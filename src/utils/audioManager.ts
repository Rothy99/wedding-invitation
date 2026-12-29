// Global Wedding Audio Controller for Silky-Smooth Playback Across Mobile & Desktop
import { backgroundConfig } from '../config/backgroundConfig';
import { firstScreenConfig } from '../config/firstScreenConfig';
import { weddingData } from '../config/weddingConfig';

type AudioSubscriber = (playing: boolean, isBlocked: boolean) => void;

const TARGET_VOLUME = 0.88;

class WeddingAudioManager {
  private audio: HTMLAudioElement | null = null;
  private videoEl: HTMLVideoElement | null = null;
  private isPlaying: boolean = false;
  private isBlocked: boolean = false;
  private isPlayPending: boolean = false;
  private listeners: Set<AudioSubscriber> = new Set();
  private shouldPlayOnUnlock: boolean = false;
  private fadeFrameId: number | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      if (!this.isVideoAudioMode()) {
        this.initAudio();
      }
      this.setupGlobalInteractionListeners();
    }
  }

  /** Check if video is active and should provide audio instead of mp3 */
  public isVideoAudioMode(): boolean {
    const isBgVideo = backgroundConfig.type === 'video' && backgroundConfig.video.hasAudio;
    const isFirstScreenVideo =
      (firstScreenConfig.type === 'video' && firstScreenConfig.video.hasAudio) ||
      (firstScreenConfig.type === 'match_background' && isBgVideo);
    return isBgVideo || isFirstScreenVideo;
  }

  /** Attach the background video element to synchronize volume and playback states */
  public attachVideo(video: HTMLVideoElement | null) {
    this.videoEl = video;
    if (this.isVideoAudioMode() && this.videoEl) {
      this.videoEl.addEventListener('play', () => {
        this.isPlaying = !this.videoEl?.muted && !this.videoEl?.paused;
        this.notify();
      });

      this.videoEl.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });

      this.videoEl.addEventListener('volumechange', () => {
        this.isPlaying = !this.videoEl?.muted && !this.videoEl?.paused;
        this.notify();
      });
    }
  }

  private initAudio() {
    if (this.audio || this.isVideoAudioMode()) return;
    try {
      const audio = new Audio(weddingData.music.url || '/wedding_music.mp3');
      audio.loop = true;
      audio.preload = 'auto';
      // Required for mobile Safari & iOS WebKit
      (audio as unknown as { playsInline?: boolean }).playsInline = true;
      audio.volume = TARGET_VOLUME;

      audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.isBlocked = false;
        this.shouldPlayOnUnlock = false;
        this.notify();
      });

      audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.notify();
      });

      audio.addEventListener('ended', () => {
        this.isPlaying = false;
        this.notify();
      });

      this.audio = audio;
    } catch (e) {
      console.warn('Audio initialization warning:', e);
    }
  }

  private cancelFade() {
    if (this.fadeFrameId !== null) {
      cancelAnimationFrame(this.fadeFrameId);
      this.fadeFrameId = null;
    }
  }

  /** Smooth eased volume ramp (safe no-op on iOS where volume is hardware-controlled) */
  private fadeVolume(
    el: HTMLMediaElement,
    from: number,
    to: number,
    durationMs: number,
    onDone?: () => void
  ) {
    this.cancelFade();
    const startTime = performance.now();
    try {
      el.volume = Math.max(0, Math.min(1, from));
    } catch {
      onDone?.();
      return;
    }

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      // Cubic ease-out for natural acoustic fade
      const eased = 1 - Math.pow(1 - t, 3);
      try {
        el.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
      } catch {
        this.fadeFrameId = null;
        onDone?.();
        return;
      }

      if (t < 1) {
        this.fadeFrameId = requestAnimationFrame(step);
      } else {
        this.fadeFrameId = null;
        onDone?.();
      }
    };

    this.fadeFrameId = requestAnimationFrame(step);
  }

  private setupGlobalInteractionListeners() {
    const handleGesture = () => {
      if (!this.shouldPlayOnUnlock || this.isPlaying || this.isPlayPending) {
        return;
      }
      this.play();
    };

    // Minimal clean gesture set to avoid duplicate concurrent play() collisions on a single tap
    const events = ['pointerdown', 'click', 'keydown'];
    events.forEach((evt) => {
      window.addEventListener(evt, handleGesture, { passive: true, capture: true });
    });
  }

  public play(): Promise<void> {
    this.shouldPlayOnUnlock = true;

    // Video Mode: Unmute and fade in video audio cleanly
    if (this.isVideoAudioMode()) {
      if (!this.videoEl) return Promise.resolve();
      if (!this.videoEl.paused && !this.videoEl.muted && this.isPlaying) {
        return Promise.resolve();
      }
      if (this.isPlayPending) return Promise.resolve();

      this.isPlayPending = true;
      const targetVol = firstScreenConfig.audio.volume ?? backgroundConfig.video.volume ?? TARGET_VOLUME;
      this.videoEl.muted = false;
      return this.videoEl
        .play()
        .then(() => {
          this.isPlayPending = false;
          this.isPlaying = true;
          this.isBlocked = false;
          this.shouldPlayOnUnlock = false;
          if (this.videoEl) {
            this.fadeVolume(this.videoEl, 0.05, targetVol, 900);
          }
          this.notify();
        })
        .catch(() => {
          this.isPlayPending = false;
          this.isPlaying = false;
          this.isBlocked = true;
          this.notify();
        });
    }

    // MP3 Mode: Guard strictly against duplicate overlapping play() calls
    this.initAudio();
    if (!this.audio) return Promise.resolve();

    if (!this.audio.paused && this.isPlaying) {
      this.shouldPlayOnUnlock = false;
      return Promise.resolve();
    }

    if (this.isPlayPending) {
      return Promise.resolve();
    }

    this.isPlayPending = true;
    const isFreshStart = this.audio.currentTime < 0.1;

    // Start low before play() so there is zero abrupt volume pop
    try {
      this.audio.volume = isFreshStart ? 0.04 : 0.12;
    } catch {
      // Ignore on iOS read-only volume
    }

    return this.audio
      .play()
      .then(() => {
        this.isPlayPending = false;
        this.isPlaying = true;
        this.isBlocked = false;
        this.shouldPlayOnUnlock = false;
        if (this.audio) {
          this.fadeVolume(
            this.audio,
            isFreshStart ? 0.04 : 0.12,
            TARGET_VOLUME,
            isFreshStart ? 1200 : 500
          );
        }
        this.notify();
      })
      .catch(() => {
        this.isPlayPending = false;
        this.isPlaying = false;
        this.isBlocked = true;
        this.notify();
      });
  }

  public pause(): void {
    this.shouldPlayOnUnlock = false;
    this.isBlocked = false;
    this.isPlayPending = false;
    this.cancelFade();

    // Video Mode: Smooth fade-out then mute
    if (this.isVideoAudioMode()) {
      if (this.videoEl) {
        const v = this.videoEl;
        this.fadeVolume(v, v.volume, 0, 220, () => {
          v.muted = true;
        });
      }
      this.isPlaying = false;
      this.notify();
      return;
    }

    // MP3 Mode: Smooth fade-out then pause (no harsh digital click)
    if (this.audio) {
      const a = this.audio;
      this.isPlaying = false;
      this.notify();
      if (!a.paused) {
        this.fadeVolume(a, a.volume, 0, 220, () => {
          a.pause();
          try {
            a.volume = TARGET_VOLUME;
          } catch {
            // Ignore on iOS
          }
        });
      }
    }
  }

  public toggle(): void {
    if (this.isVideoAudioMode()) {
      if (this.videoEl) {
        if (this.videoEl.muted || this.videoEl.paused) {
          this.play();
        } else {
          this.pause();
        }
      }
      return;
    }

    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getIsBlocked(): boolean {
    return this.isBlocked;
  }

  public subscribe(cb: AudioSubscriber): () => void {
    this.listeners.add(cb);
    cb(this.isPlaying, this.isBlocked);
    return () => this.listeners.delete(cb);
  }

  private notify() {
    this.listeners.forEach((cb) => cb(this.isPlaying, this.isBlocked));
  }
}

export const weddingAudio = new WeddingAudioManager();
