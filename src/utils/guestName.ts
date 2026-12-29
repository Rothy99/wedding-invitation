/**
 * Personalized Guest Link utilities for Khmer & Latin names.
 *
 * Supported clean URL formats:
 *   1. Compact short code (100% ASCII, 1-line, never percent-encodes in Chrome/Telegram/Messenger):
 *        https://somaly-wedding-invitation.vercel.app/g/<compact_code>
 *   2. Direct readable Khmer slug (no %E1%9E garbage, spaces replaced with '-'):
 *        https://somaly-wedding-invitation.vercel.app/to/ចំរើន-និង-សុម៉ាលី
 *        https://somaly-wedding-invitation.vercel.app/guest/ចំរើន-និង-សុម៉ាលី
 *   3. Legacy query parameters (auto-normalized to /g/<code> in browser bar for Khmer):
 *        https://somaly-wedding-invitation.vercel.app/?to=ចំរើន%20និង%20សុម៉ាលី
 */

const KHMER_BLOCK_START = 0x1780;
const KHMER_BLOCK_END = 0x17ff;

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(input: string): Uint8Array | null {
  try {
    const base64 = input.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (base64.length % 4)) % 4;
    const padded = base64 + '='.repeat(padLen);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

/**
 * Packs Khmer Unicode (U+1780..U+17FF) into 1 byte/char instead of 3 UTF-8 bytes
 * (~3.5x shorter than UTF-8 percent-encoding, 100% lossless for any Unicode text).
 */
export function encodeGuestCode(name: string): string {
  const cleaned = sanitizeGuestName(name);
  if (!cleaned) return '';

  const encoder = new TextEncoder();
  const out: number[] = [];

  for (const ch of cleaned) {
    const cp = ch.codePointAt(0);
    if (cp === undefined) continue;

    if (cp >= KHMER_BLOCK_START && cp <= KHMER_BLOCK_END) {
      // High bit 1 + 7-bit offset covers the entire Khmer script block (128 codepoints)
      out.push(0x80 | (cp - KHMER_BLOCK_START));
    } else if (cp >= 0x20 && cp <= 0x7e) {
      // Printable ASCII (space, English letters, digits, basic punctuation)
      out.push(cp);
    } else {
      // Escape tag 0x01..0x04 = raw UTF-8 byte length for any other Unicode character
      const utf8 = encoder.encode(ch);
      if (utf8.length >= 1 && utf8.length <= 4) {
        out.push(utf8.length);
        for (let i = 0; i < utf8.length; i++) {
          out.push(utf8[i]);
        }
      }
    }
  }

  return bytesToBase64Url(new Uint8Array(out));
}

export function decodeGuestCode(code: string): string {
  const trimmed = code.trim();
  if (!trimmed) return '';

  const bytes = base64UrlToBytes(trimmed);
  if (!bytes || bytes.length === 0) return '';

  const decoder = new TextDecoder('utf-8', { fatal: false });
  const parts: string[] = [];
  let i = 0;

  while (i < bytes.length) {
    const b = bytes[i++];
    if (b >= 0x80) {
      parts.push(String.fromCharCode(KHMER_BLOCK_START + (b & 0x7f)));
    } else if (b >= 0x20 && b <= 0x7e) {
      parts.push(String.fromCharCode(b));
    } else if (b >= 1 && b <= 4 && i + b <= bytes.length) {
      parts.push(decoder.decode(bytes.subarray(i, i + b)));
      i += b;
    } else {
      return '';
    }
  }

  return sanitizeGuestName(parts.join(''));
}

export function sanitizeGuestName(raw: string): string {
  return raw
    .replace(/[\u200B\uFEFF]/g, '') // Strip invisible zero-width spaces / BOM
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizePathOrQueryGuestName(raw: string): string {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    decoded = raw;
  }
  // Convert '-', '_', '+' slug separators back into natural spaces
  return sanitizeGuestName(decoded.replace(/[-_+]+/g, ' '));
}

export function getGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return '';

  try {
    const pathname = window.location.pathname;

    // 1. Compact short code path: /g/<code>
    const shortMatch = pathname.match(/^\/g\/([A-Za-z0-9_-]+)\/?$/);
    if (shortMatch && shortMatch[1]) {
      const decoded = decodeGuestCode(shortMatch[1]);
      if (decoded) return decoded;
    }

    // 2. Clean readable path: /to/<khmer-name> or /guest/<khmer-name>
    const pathMatch = pathname.match(/^\/(?:to|guest)\/(.+?)\/?$/i);
    if (pathMatch && pathMatch[1]) {
      return normalizePathOrQueryGuestName(pathMatch[1]);
    }

    // 3. Query parameters: ?g=<code>, ?to=<name>, ?name=<name>, ?guest=<name>
    const params = new URLSearchParams(window.location.search);
    const shortQuery = params.get('g');
    if (shortQuery) {
      const decoded = decodeGuestCode(shortQuery);
      if (decoded) return decoded;
    }

    const rawParam = params.get('to') || params.get('name') || params.get('guest') || '';
    if (rawParam) {
      return normalizePathOrQueryGuestName(rawParam);
    }
  } catch (e) {
    console.warn('Could not parse guest name from URL', e);
  }

  return '';
}

/**
 * If a visitor opens a raw ?to=<Khmer name> link (which Chrome percent-encodes to
 * ugly %E1%9E%85... when copied), silently upgrade the browser URL bar to the
 * clean 1-line /g/<code> link so copying from Chrome stays short and clean!
 */
export function normalizeGuestUrlInAddressBar(): void {
  if (typeof window === 'undefined' || !window.history?.replaceState) return;

  try {
    const params = new URLSearchParams(window.location.search);
    const hasLegacyGuestParam = params.has('to') || params.has('name') || params.has('guest');
    if (!hasLegacyGuestParam) return;

    const guestName = getGuestNameFromUrl();
    if (!guestName) return;

    const code = encodeGuestCode(guestName);
    if (!code) return;

    const nextUrl = `/g/${code}`;
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  } catch {
    // Ignore history API restrictions
  }
}

function getBaseOrigin(origin?: string): string {
  return (
    origin ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://somaly-wedding-invitation.vercel.app')
  ).replace(/\/+$/, '');
}

/**
 * Generates a compact 1-line ASCII link (never turns into %E1%9E... in Chrome or Telegram).
 * Example: https://somaly-wedding-invitation.vercel.app/g/hcqavpMgk7eEIJ-7mMm2m7g
 */
export function buildShortGuestInviteLink(guestName: string, origin?: string): string {
  const base = getBaseOrigin(origin);
  const code = encodeGuestCode(guestName);
  if (!code) return base;
  return `${base}/g/${code}`;
}

/**
 * Generates a human-readable Khmer path link with '-' instead of spaces (no %E1%9E...).
 * Example: https://somaly-wedding-invitation.vercel.app/to/ចំរើន-និង-សុម៉ាលី
 */
export function buildCleanKhmerInviteLink(guestName: string, origin?: string): string {
  const base = getBaseOrigin(origin);
  const cleaned = sanitizeGuestName(guestName)
    .replace(/[/?#%]+/g, '')
    .replace(/\s+/g, '-');

  if (!cleaned) return base;
  return `${base}/to/${cleaned}`;
}

export function isInviteBuilderRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (pathname === '/invite') return true;
  const params = new URLSearchParams(window.location.search);
  return params.has('invite');
}
