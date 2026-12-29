import React, { useState } from 'react';
import { Copy, Check, Send, ExternalLink, Sparkles, Link2, ArrowLeft, ShieldCheck } from 'lucide-react';
import {
  buildShortGuestInviteLink,
  buildCleanKhmerInviteLink,
  sanitizeGuestName,
} from '../utils/guestName';
import { weddingData } from '../config/weddingConfig';
import { KbachPhkaChan, KhmerDivider } from './KhmerMotif';
import { RoyalMonogramSeal } from './RoyalMonogramSeal';

type LinkStyle = 'short' | 'khmer';

export const InviteLinkBuilder: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [linkStyle, setLinkStyle] = useState<LinkStyle>('short');
  const [copiedMode, setCopiedMode] = useState<'link' | 'message' | null>(null);

  const displayName = sanitizeGuestName(guestName);
  const shortLink = buildShortGuestInviteLink(displayName);
  const khmerLink = buildCleanKhmerInviteLink(displayName);
  const activeLink = linkStyle === 'short' ? shortLink : khmerLink;

  const { groom, bride } = weddingData.couple;
  const { event } = weddingData;

  const fullGreetingMessage = displayName
    ? `សូមគោរពអញ្ជើញ ${displayName} ចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយសក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់ ${groom.nameKhmer} និង ${bride.nameKhmer} នៅ${event.solarDateKhmer} ។\n\nសូមចុចមើលធៀបការឌីជីថល៖\n${activeLink}`
    : `សូមគោរពអញ្ជើញចូលរួមក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់ ${groom.nameKhmer} និង ${bride.nameKhmer} នៅ${event.solarDateKhmer} ។\n\nសូមចុចមើលធៀបការឌីជីថល៖\n${activeLink}`;

  const handleCopy = async (text: string, mode: 'link' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 2500);
  };

  // Always pass the compact ASCII short link to t.me/share/url so Telegram never shows %E1%9E...
  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(shortLink)}&text=${encodeURIComponent(
    displayName
      ? `សូមគោរពអញ្ជើញ ${displayName} ចូលរួមពិធីមង្គលការ ${groom.nameKhmer} & ${bride.nameKhmer}`
      : `សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ ${groom.nameKhmer} & ${bride.nameKhmer}`
  )}`;

  return (
    <div className="min-h-screen relative z-10 flex items-center justify-center px-3 py-8">
      <div className="w-full max-w-xl rounded-3xl card-luxury-light p-6 sm:p-8 text-center">
        <div className="flex flex-col items-center mb-4">
          <KbachPhkaChan size={30} className="mb-2" />
          <RoyalMonogramSeal size="sm" variant="dark" />
          <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-primary-600 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guest Link Generator</span>
          </span>
          <h1 className="font-moul text-xl sm:text-2xl text-primary-900 mt-1 leading-[1.7]">
            បង្កើតតំណភ្ជាប់អញ្ជើញភ្ញៀវស្អាត
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 font-kantumruy mt-1 leading-relaxed">
            វាយឈ្មោះភ្ញៀវជាភាសាខ្មែរ ដើម្បីបង្កើត Link ខ្លីស្អាត គ្មានកូដ %E1%9E... ពេលផ្ញើតាម Telegram ឬ Messenger
          </p>
          <KhmerDivider className="my-3.5" />
        </div>

        {/* Guest Name Input */}
        <div className="text-left space-y-2 mb-4">
          <label className="block text-xs sm:text-sm font-semibold text-primary-900 font-kantumruy">
            ឈ្មោះភ្ញៀវកិត្តិយស (Guest Name)
          </label>
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="ឧទាហរណ៍៖ ចំរើន និង សុម៉ាលី ឬ លោកពូ សុខារ៉ា និងភរិយា"
            className="w-full px-4 py-3 rounded-xl border border-primary-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-300/30 bg-white text-stone-900 placeholder-stone-400 text-sm font-kantumruy outline-none transition-all"
          />
        </div>

        {/* Live Invitation Card Name Preview */}
        {displayName && (
          <div className="mb-4 px-4 py-2.5 rounded-2xl bg-white/95 border border-primary-200/80 shadow-sm text-center">
            <span className="block text-[11px] font-semibold text-primary-600 font-kantumruy mb-0.5">
              សូមគោរពអញ្ជើញ
            </span>
            <p className="font-moul text-base sm:text-lg text-primary-900 leading-[1.9]">
              {displayName}
            </p>
          </div>
        )}

        {/* Link Format Toggle */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-primary-50/90 border border-primary-200/70 mb-4">
          <button
            type="button"
            onClick={() => setLinkStyle('short')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold font-kantumruy transition-all cursor-pointer ${
              linkStyle === 'short'
                ? 'btn-primary-pink shadow-sm'
                : 'text-primary-800 hover:bg-white/80'
            }`}
          >
            Link ខ្លីស្អាត (ណែនាំ)
          </button>
          <button
            type="button"
            onClick={() => setLinkStyle('khmer')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold font-kantumruy transition-all cursor-pointer ${
              linkStyle === 'khmer'
                ? 'btn-primary-pink shadow-sm'
                : 'text-primary-800 hover:bg-white/80'
            }`}
          >
            Link អក្សរខ្មែរផ្ទាល់
          </button>
        </div>

        {/* Generated URL Preview Box */}
        <div className="text-left p-4 rounded-2xl bg-primary-50/80 border border-primary-200/80 mb-5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-primary-700 font-semibold mb-1.5 font-kantumruy">
            <span className="inline-flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5" />
              <span>
                {linkStyle === 'short'
                  ? 'Link ខ្លីស្អាត (ចុចបាន ១០០% គ្រប់កម្មវិធី)'
                  : 'Link អក្សរខ្មែរផ្ទាល់ (Clean Khmer Path)'}
              </span>
            </span>
            {linkStyle === 'short' && (
              <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3 h-3" />
                <span>គ្មាន %E1%9E</span>
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-primary-950 font-kantumruy break-all leading-[1.8] select-all bg-white/95 px-3 py-2 rounded-xl border border-primary-100">
            {activeLink}
          </p>
        </div>

        {/* Primary Copy Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
          <button
            type="button"
            onClick={() => handleCopy(activeLink, 'link')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl btn-primary-pink font-medium text-xs sm:text-sm font-kantumruy cursor-pointer transition-all active:scale-95"
          >
            {copiedMode === 'link' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedMode === 'link' ? 'បានចម្លង Link ហើយ!' : 'ចម្លង Link ស្អាត'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy(fullGreetingMessage, 'message')}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-primary-50 text-primary-900 border border-primary-200 font-medium text-xs sm:text-sm font-kantumruy shadow-sm cursor-pointer transition-all active:scale-95"
          >
            {copiedMode === 'message' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-primary-600" />}
            <span>{copiedMode === 'message' ? 'បានចម្លងសារពេញ!' : 'ចម្លងសារអញ្ជើញ + Link'}</span>
          </button>
        </div>

        {/* Share & Preview Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
          <a
            href={telegramShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 text-primary-900 border border-primary-200 font-medium text-xs sm:text-sm font-kantumruy shadow-sm transition-all"
          >
            <Send className="w-4 h-4 text-[#0088cc]" />
            <span>ផ្ញើតាម Telegram</span>
          </a>

          <a
            href={activeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-primary-50 text-primary-900 border border-primary-200 font-medium text-xs sm:text-sm font-kantumruy shadow-sm transition-all"
          >
            <ExternalLink className="w-4 h-4 text-primary-600" />
            <span>បើកសាកល្បងធៀបការ</span>
          </a>
        </div>

        <a
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-primary-700 hover:text-primary-900 font-kantumruy font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ត្រឡប់ទៅធៀបការដើម</span>
        </a>
      </div>
    </div>
  );
};

export default InviteLinkBuilder;
