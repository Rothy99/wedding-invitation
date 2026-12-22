import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Clock, Sparkles, Calendar, MapPin, Moon, Music } from 'lucide-react';
import { toKhmerDigits, weddingData } from '../config/weddingConfig';
import { backgroundConfig } from '../config/backgroundConfig';
import { firstScreenConfig, getFirstScreenMedia } from '../config/firstScreenConfig';
import { weddingAudio } from '../utils/audioManager';
import { KbachPhkaChan, KhmerCardBackground } from './KhmerMotif';
import { RoyalMonogramSeal } from './RoyalMonogramSeal';

interface EnvelopeCoverProps {
  onOpen: () => void;
  isOpen: boolean;
}

const COUNTDOWN_SECONDS = 
  firstScreenConfig.duration?.countdownSeconds ?? 
  firstScreenConfig.animation?.autoOpenCountdownSeconds ?? 
  10;

export const EnvelopeCover: React.FC<EnvelopeCoverProps> = ({ onOpen, isOpen }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [guestName, setGuestName] = useState<string>('');
  const [countdown, setCountdown] = useState<number>(COUNTDOWN_SECONDS);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const leftVideoRef = useRef<HTMLVideoElement>(null);
  const rightVideoRef = useRef<HTMLVideoElement>(null);

  const media = getFirstScreenMedia();
  const { groom, bride } = weddingData.couple;

  // Immediately request video music playback on first screen if configured
  useEffect(() => {
    if (firstScreenConfig.audio.playMusic) {
      weddingAudio.play();
    }
  }, []);

  // When background is not video, attach left door video to audioManager
  useEffect(() => {
    if (media.type === 'video' && leftVideoRef.current && backgroundConfig.type !== 'video') {
      weddingAudio.attachVideo(leftVideoRef.current);
    }
  }, [media.type]);

  // Frame-level synchronization between left and right door videos
  useEffect(() => {
    if (media.type !== 'video') return;
    const v1 = leftVideoRef.current;
    const v2 = rightVideoRef.current;
    if (!v1 || !v2) return;

    const sync = () => {
      if (Math.abs(v1.currentTime - v2.currentTime) > 0.08) {
        v2.currentTime = v1.currentTime;
      }
    };
    v1.addEventListener('timeupdate', sync);
    return () => {
      v1.removeEventListener('timeupdate', sync);
    };
  }, [media.type]);

  // Extract guest name from URL parameters (?to=..., ?guest=..., ?name=...)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const name = params.get('to') || params.get('name') || params.get('guest') || '';
      if (name) {
        setGuestName(decodeURIComponent(name).trim());
      }
    } catch (e) {
      console.warn('Could not parse guest name from URL', e);
    }
  }, []);

  // Unmount completely after transition finishes (3700ms) to ensure full slow-motion completes
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsDismissed(true);
      }, 3700);
      return () => clearTimeout(timer);
    } else {
      setIsDismissed(false);
    }
  }, [isOpen]);

  const handleOpenInvitation = () => {
    if (isAnimating || isOpen) return;
    setIsAnimating(true);
    setIsPressed(true);

    // Synchronously trigger wedding audio in direct user interaction context
    weddingAudio.play();

    // Clear auto countdown timer if user clicked manually or timer expired
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    // Wave 1: Immediate golden and rose petal confetti
    confetti({
      particleCount: 55,
      spread: 80,
      origin: { y: 0.62 },
      colors: ['#EC4899', '#F472B6', '#FBCFE8', '#D4AF37', '#FFF7D6', '#F5DE96'],
      disableForReducedMotion: true,
      zIndex: 9999,
    });

    // Wave 2: Soft shower of golden stardust from both sides
    setTimeout(() => {
      confetti({
        particleCount: 35,
        angle: 60,
        spread: 50,
        origin: { x: 0.08, y: 0.55 },
        colors: ['#F472B6', '#FBCFE8', '#D4AF37', '#FFFDF5'],
        zIndex: 9999,
      });
      confetti({
        particleCount: 35,
        angle: 120,
        spread: 50,
        origin: { x: 0.92, y: 0.55 },
        colors: ['#F472B6', '#FBCFE8', '#D4AF37', '#FFFDF5'],
        zIndex: 9999,
      });
    }, 650);

    // Notify parent to reveal ceremony
    onOpen();

    setTimeout(() => {
      setIsAnimating(false);
    }, 3400);
  };

  // Automatic countdown (configurable 10s) to open home invitation with sound
  useEffect(() => {
    if (isOpen) return;

    if (!firstScreenConfig.duration?.autoOpenEnabled) return;

    setCountdown(COUNTDOWN_SECONDS);

    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setTimeout(() => {
            weddingAudio.play();
            handleOpenInvitation();
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isOpen]);

  if (isDismissed) {
    return null;
  }

  const isClosed = !isOpen && !isAnimating;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0D0A08] overflow-hidden transition-opacity duration-[3400ms] ${
        isOpen
          ? 'opacity-0 pointer-events-none'
          : 'opacity-100 pointer-events-auto'
      }`}
      style={{
        transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.35, 1)',
        willChange: 'opacity',
      }}
    >
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[radial-gradient(circle_at_50%_40%,rgba(236,72,153,0.22),transparent_70%)]" />

      {/* Main First Page Card with Royal Double Door Unveiling Mechanism */}
      <div 
        onClick={handleOpenInvitation}
        className="relative w-full max-w-[420px] h-[100dvh] sm:h-[90vh] sm:max-h-[860px] sm:rounded-[36px] overflow-hidden shadow-2xl sm:border sm:border-gold-400/50 select-none bg-stone-900 flex flex-col justify-between cursor-pointer"
        style={{
          boxShadow: '0 30px 80px -10px rgba(0,0,0,0.95), 0 0 40px rgba(212,175,55,0.35)',
        }}
        title="ចុចទីណាលើអេក្រង់ក៏បាន ដើម្បីបើក & ស្តាប់បទភ្លេង"
      >
        {/* ========================================================= */}
        {/* LEFT ROYAL DOOR WING (Glides left in cinematic slow motion) */}
        {/* ========================================================= */}
        <div 
          className={`absolute inset-y-0 left-0 w-[50.2%] overflow-hidden z-20 pointer-events-none transition-transform ${
            isOpen ? '-translate-x-[102%]' : 'translate-x-0'
          }`}
          style={{
            transitionDuration: `${firstScreenConfig.animation.doorOpenDurationMs}ms`,
            transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.35, 1)',
            willChange: 'transform',
          }}
        >
          <div className="absolute top-0 left-0 w-[200%] h-full">
            {media.type === 'video' ? (
              <video
                ref={leftVideoRef}
                src={media.url}
                poster={media.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ objectPosition: media.objectPosition || 'center 25%' }}
              />
            ) : (
              <img
                src={media.url}
                alt={media.alt || ''}
                loading="eager"
                decoding="sync"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ objectPosition: media.objectPosition || 'center 15%' }}
              />
            )}
            {/* Ambient Top & Bottom Vignettes */}
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#2A0917]/65 via-[#2A0917]/25 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#2A0917]/72 via-[#2A0917]/30 to-transparent pointer-events-none" />
          </div>

          {/* Right edge of left door: soft rose-pearl rim light */}
          <div className="absolute top-0 bottom-0 right-0 w-[1px] bg-gradient-to-b from-transparent via-pink-200/75 to-transparent shadow-[0_0_8px_rgba(244,114,182,0.55)]" />
        </div>

        {/* ========================================================= */}
        {/* RIGHT ROYAL DOOR WING (Glides right in cinematic slow motion) */}
        {/* ========================================================= */}
        <div 
          className={`absolute inset-y-0 right-0 w-[50.2%] overflow-hidden z-20 pointer-events-none transition-transform ${
            isOpen ? 'translate-x-[102%]' : 'translate-x-0'
          }`}
          style={{
            transitionDuration: `${firstScreenConfig.animation.doorOpenDurationMs}ms`,
            transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.35, 1)',
            willChange: 'transform',
          }}
        >
          <div className="absolute top-0 right-0 w-[200%] h-full">
            {media.type === 'video' ? (
              <video
                ref={rightVideoRef}
                src={media.url}
                poster={media.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ objectPosition: media.objectPosition || 'center 25%' }}
              />
            ) : (
              <img
                src={media.url}
                alt={media.alt || ''}
                loading="eager"
                decoding="sync"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ objectPosition: media.objectPosition || 'center 15%' }}
              />
            )}
            {/* Ambient Top & Bottom Vignettes */}
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#2A0917]/65 via-[#2A0917]/25 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#2A0917]/72 via-[#2A0917]/30 to-transparent pointer-events-none" />
          </div>

          {/* Left edge of right door: soft rose-pearl rim light */}
          <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-transparent via-pink-200/75 to-transparent shadow-[0_0_8px_rgba(244,114,182,0.55)]" />
        </div>

        {/* ========================================================= */}
        {/* RADIANT ROSE-PEARL LIGHT BEAM (Bursts through center seam upon opening) */}
        {/* ========================================================= */}
        {firstScreenConfig.animation.showLightBeam && (
          <div 
            className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 sm:w-16 bg-gradient-to-r from-transparent via-pink-200/45 via-white/80 to-transparent pointer-events-none z-25 transition-all ${
              isOpen ? 'opacity-0 scale-x-[6]' : 'opacity-70 scale-x-100'
            }`}
            style={{
              transitionDuration: `${firstScreenConfig.animation.doorOpenDurationMs}ms`,
              transitionTimingFunction: 'cubic-bezier(0.25, 1, 0.35, 1)',
            }}
          />
        )}

        {/* Central Transparent Calligraphy Emblem on Door Seam */}
        {firstScreenConfig.animation.showMonogramSeal && (
          <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
            <RoyalMonogramSeal
              monogram="ភឹម ចំរើន & សុខ ពេជ្រសុម៉ាលី"
              size="md"
              variant="pink"
              isOpen={isOpen}
            />
          </div>
        )}

        {/* ========================================================= */}
        {/* TOP HEADER BRANDING (Consistent Pink & Pearl White Theme with Home) */}
        {/* ========================================================= */}
        <div 
          className={`relative z-30 pt-3.5 sm:pt-5 px-3 sm:px-5 text-center flex flex-col items-center pointer-events-none transition-all duration-1000 ease-out ${
            isOpen ? '-translate-y-12 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          <div className="flex items-center justify-center mb-1">
            <KbachPhkaChan size={20} />
          </div>

          <span className="text-[9px] sm:text-[11px] font-kantumruy font-semibold tracking-[0.22em] text-pink-200 uppercase drop-shadow-[0_1px_4px_rgba(42,9,23,0.75)]">
            {firstScreenConfig.branding.badgeText}
          </span>

          <h1 
            className="font-moul text-lg sm:text-2xl text-white mt-0.5 tracking-normal leading-[1.55]"
            style={{
              textShadow: '0 2px 10px rgba(131, 24, 67, 0.65), 0 1px 4px rgba(0, 0, 0, 0.5)',
              letterSpacing: '0',
            }}
          >
            {weddingData.event.titleKhmer}
          </h1>

          <p 
            className="font-moul text-xs sm:text-sm text-pink-100 tracking-normal leading-snug"
            style={{
              textShadow: '0 1px 6px rgba(42, 9, 23, 0.8)',
              letterSpacing: '0',
            }}
          >
            {groom.nameKhmer} 🤍 {bride.nameKhmer}
          </p>

          {/* Auspicious Solar Date, Venue & Khmer Lunar Date Pills (Matching Home Style) */}
          <div className="flex flex-col items-center gap-1 mt-1.5 w-full">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/92 backdrop-blur-md border border-pink-200/85 text-primary-900 text-[10px] sm:text-[11px] font-kantumruy font-semibold shadow-sm">
                <Calendar className="w-3 h-3 text-primary-600 flex-shrink-0" />
                <span>{firstScreenConfig.branding.dateTextKhmer}</span>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/92 backdrop-blur-md border border-pink-200/85 text-primary-900 text-[10px] sm:text-[11px] font-kantumruy font-semibold shadow-sm">
                <MapPin className="w-3 h-3 text-primary-600 flex-shrink-0" />
                <span>{firstScreenConfig.branding.locationTextKhmer}</span>
              </div>
            </div>
            {firstScreenConfig.branding.lunarDateTextKhmer && (
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/88 backdrop-blur-md border border-pink-200/80 text-primary-800 text-[9.5px] sm:text-[10.5px] font-kantumruy font-medium shadow-sm max-w-[96%]">
                <Moon className="w-2.5 h-2.5 text-primary-500 flex-shrink-0" />
                <span className="truncate">{firstScreenConfig.branding.lunarDateTextKhmer}</span>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* GUEST NAME OVERLAY (Dissolves gently upon opening) */}
        {/* ========================================================= */}
        {guestName && (
          <div 
            className={`absolute left-1/2 -translate-x-1/2 w-[74%] max-w-[280px] z-30 pointer-events-none flex items-center justify-center transition-all duration-600 ease-out ${
              isOpen ? 'scale-90 opacity-0 -translate-y-4' : 'scale-100 opacity-100 translate-y-0'
            }`}
            style={{ bottom: '28%' }}
          >
            <div className="relative overflow-hidden w-full py-2 px-3 rounded-xl glass-crystal-light text-center">
              <KhmerCardBackground patternOpacity={0.05} watermarkOpacity={0} />
              <div className="relative z-10">
                <span className="text-[10px] text-primary-600 font-kantumruy font-semibold block">សូមគោរពអញ្ជើញ</span>
                <span className="font-moul text-xs sm:text-sm text-primary-900 line-clamp-1 font-bold mt-0.5">
                  {guestName}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* INTERACTIVE CONTROLS (Elevated above floating MusicPlayer) */}
        {/* ========================================================= */}
        <div 
          className={`relative inset-x-0 z-30 flex flex-col items-center px-5 pb-20 sm:pb-12 mt-auto transition-all duration-900 ease-out ${
            isOpen ? 'translate-y-12 opacity-0 scale-95' : 'translate-y-0 opacity-100 scale-100'
          }`}
        >
          {/* Main Pill Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleOpenInvitation();
            }}
            disabled={!isClosed}
            aria-label="បើកលិខិតអញ្ជើញ"
            className={`relative w-full max-w-[248px] py-3.5 px-6 rounded-full btn-primary-pink active:scale-95 text-white font-kantumruy font-semibold text-sm sm:text-base border border-pink-200/80 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group hover:scale-[1.02] ${
              isPressed ? 'scale-95 ring-2 ring-pink-200' : 'animate-pulse-glow'
            } overflow-hidden`}
          >
            {/* Clean Soft White-Pink Shimmer Progress Bar */}
            <div 
              className="absolute left-0 bottom-0 top-0 bg-white/20 transition-all duration-700 ease-linear pointer-events-none"
              style={{ width: isPressed ? '100%' : `${((COUNTDOWN_SECONDS - countdown) / COUNTDOWN_SECONDS) * 100}%` }}
            />

            <Music className="relative z-10 w-4 h-4 text-pink-100 flex-shrink-0" />
            <span className="relative z-10 tracking-normal font-semibold">បើកលិខិតអញ្ជើញ</span>
            <Heart className="relative z-10 w-4 h-4 fill-white text-white group-hover:scale-125 transition-transform duration-300 flex-shrink-0" />
          </button>

          {/* Clean Crisp White Hint */}
          <span className="text-[10px] sm:text-[11px] text-white/95 font-kantumruy mt-2 drop-shadow-[0_1px_4px_rgba(42,9,23,0.85)] pointer-events-none">
            ប៉ះលើអេក្រង់ដើម្បីស្តាប់ភ្លេង ឬរង់ចាំបើកស្វ័យប្រវត្តិ
          </span>

          {/* Pearl-White Countdown Badge (Matching Home Pills) */}
          <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 border border-pink-200/85 text-primary-900 text-[11px] font-kantumruy font-medium mt-1.5 backdrop-blur-md shadow-md pointer-events-none">
            <Clock className="w-3 h-3 text-primary-600 animate-pulse flex-shrink-0" />
            <span>បើកស្វ័យប្រវត្តិក្នុង <strong className="text-primary-700 font-moul text-xs">{toKhmerDigits(countdown)}</strong> វិនាទី</span>
            <Sparkles className="w-2.5 h-2.5 text-primary-500 ml-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default EnvelopeCover;
