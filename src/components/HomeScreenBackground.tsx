import React, { useEffect, useRef } from 'react';
import { backgroundConfig } from '../config/backgroundConfig';
import { firstScreenConfig } from '../config/firstScreenConfig';
import { weddingAudio } from '../utils/audioManager';

interface HomeScreenBackgroundProps {
  isEnvelopeOpen: boolean;
}

export const HomeScreenBackground: React.FC<HomeScreenBackgroundProps> = ({ isEnvelopeOpen }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Attach video to audioManager if in video mode and immediately start music if configured
  useEffect(() => {
    if (backgroundConfig.type === 'video' && videoRef.current) {
      weddingAudio.attachVideo(videoRef.current);
      if (firstScreenConfig.audio.playMusic || backgroundConfig.video.hasAudio) {
        weddingAudio.play();
      }
    }
  }, []);

  // When envelope opens and video has audio, ensure video sound is playing
  useEffect(() => {
    if (isEnvelopeOpen && backgroundConfig.type === 'video' && backgroundConfig.video.hasAudio) {
      weddingAudio.play();
    }
  }, [isEnvelopeOpen]);

  const { overlay } = backgroundConfig;
  const blurFilter = overlay.blurPx > 0 ? `blur(${overlay.blurPx}px) brightness(1.06) saturate(112%)` : undefined;
  const tintTopAlpha = Math.min(0.95, overlay.tintOpacity + 0.06);
  const tintMidAlpha = Math.max(0.2, overlay.tintOpacity - 0.05);
  const tintBottomAlpha = Math.min(0.95, overlay.tintOpacity + 0.08);
  const pinkGlow = overlay.pinkGlowOpacity ?? 0.28;

  return (
    <div 
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#FCE4EE]"
      style={{ contain: 'strict' }}
      aria-hidden="true"
    >
      {/* 1. MEDIA LAYER (Image or Video — softly scaled when blurred to avoid edge fringes) */}
      {backgroundConfig.type === 'video' ? (
        <video
          ref={(el) => {
            videoRef.current = el;
            if (el && backgroundConfig.type === 'video') {
              weddingAudio.attachVideo(el);
            }
          }}
          src={backgroundConfig.video.url}
          poster={backgroundConfig.video.poster || backgroundConfig.image.url}
          autoPlay
          playsInline
          loop={backgroundConfig.video.loop}
          muted={true} // Starts muted for reliable browser autoplay before user interaction
          preload="auto"
          className="w-full h-full object-cover object-center"
          style={{
            filter: blurFilter,
            WebkitFilter: blurFilter,
            transform: overlay.blurPx > 0 ? 'translate3d(0, 0, 0) scale(1.06)' : 'translate3d(0, 0, 0)',
          }}
        />
      ) : (
        <img
          src={backgroundConfig.image.url}
          alt={backgroundConfig.image.alt}
          className="w-full h-full object-cover object-[center_top]"
          style={{
            filter: blurFilter,
            WebkitFilter: blurFilter,
            transform: overlay.blurPx > 0 ? 'translate3d(0, 0, 0) scale(1.06)' : 'translate3d(0, 0, 0)',
          }}
          loading="eager"
        />
      )}

      {/* 2. DREAMY BLUSH-PINK FROSTED TINT OVERLAY */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(255, 224, 238, ${tintTopAlpha}) 0%, rgba(253, 212, 231, ${tintMidAlpha}) 50%, rgba(255, 222, 237, ${tintBottomAlpha}) 100%)`,
        }}
      />

      {/* 2B. SOFT ROMANTIC ROSE-PINK AMBIENT RADIAL GLOW */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 18%, rgba(244, 114, 182, ${pinkGlow}) 0%, rgba(251, 207, 232, ${pinkGlow * 0.65}) 48%, rgba(236, 72, 153, ${pinkGlow * 0.35}) 100%)`,
        }}
      />

      {/* 3. AUTHENTIC KHMER SILK BROCADE PATTERN */}
      {overlay.showSilkPattern && (
        <div className="absolute inset-0 bg-khmer-silk-pattern opacity-25 mix-blend-soft-light" />
      )}

      {/* 4. SUBTLE BLUSH-PINK DEPTH VIGNETTE */}
      {overlay.showVignette && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBCFE8]/45 via-transparent to-[#F9A8D4]/40" />
      )}
    </div>
  );
};

export default HomeScreenBackground;
