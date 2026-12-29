import React, { useState, useEffect } from 'react';
import { EnvelopeCover } from './components/EnvelopeCover';
import { HeaderBlessing } from './components/HeaderBlessing';
import { CoupleSection } from './components/CoupleSection';
import { CountdownTimer } from './components/CountdownTimer';
import { ScheduleSection } from './components/ScheduleSection';
import { VenueMap } from './components/VenueMap';
import { GallerySection } from './components/GallerySection';
import { RsvpSection } from './components/RsvpSection';
import { WishesWall } from './components/WishesWall';
import { KhqrGiftModal } from './components/KhqrGiftModal';
import { FooterBlessing } from './components/FooterBlessing';
import { MusicPlayer } from './components/MusicPlayer';
import { FallingPetals } from './components/FallingPetals';
import { KbachVineRibbon } from './components/KhmerMotif';
import { ScrollReveal } from './components/ScrollReveal';
import { CycleSparkleOverlay } from './components/CycleSparkleOverlay';
import { HomeScreenBackground } from './components/HomeScreenBackground';
import { InviteLinkBuilder } from './components/InviteLinkBuilder';
import { isInviteBuilderRoute, normalizeGuestUrlInAddressBar } from './utils/guestName';
import { weddingData } from './config/weddingConfig';
import { ChevronUp } from 'lucide-react';

export const App: React.FC = () => {
  const isInvitePage = isInviteBuilderRoute();
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isCycleSparkleActive, setIsCycleSparkleActive] = useState(false);
  const [shouldAutoPlayMusic, setShouldAutoPlayMusic] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isOpeningDone, setIsOpeningDone] = useState(false);

  // Throttled high-efficiency scroll listener: only triggers setState on actual threshold crossings
  useEffect(() => {
    let prev = false;
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const shouldShow = window.scrollY > 450;
          if (shouldShow !== prev) {
            prev = shouldShow;
            setShowScrollTop(shouldShow);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Upgrade raw ?to=<Khmer> URLs in the browser bar into clean short /g/<code> links
  useEffect(() => {
    if (!isInvitePage) {
      normalizeGuestUrlInAddressBar();
    }
  }, [isInvitePage]);

  // Free GPU layer immediately after the 1.35s silky unveiling completes
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isEnvelopeOpen) {
      timer = setTimeout(() => {
        setIsOpeningDone(true);
      }, 1500);
    } else {
      setIsOpeningDone(false);
    }
    return () => clearTimeout(timer);
  }, [isEnvelopeOpen]);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setIsCycleSparkleActive(true);
    setShouldAutoPlayMusic(true);
    // Avoid synchronous scroll jump mid-transition if already at top
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const handleReopenEnvelope = () => {
    setIsEnvelopeOpen(false);
    setIsOpeningDone(false);
    setIsCycleSparkleActive(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isInvitePage) {
    return (
      <div className="min-h-screen text-stone-800 font-kantumruy relative selection:bg-gold-500 selection:text-burgundy-950 overflow-x-hidden">
        <HomeScreenBackground isEnvelopeOpen={true} />
        <InviteLinkBuilder />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-stone-800 font-kantumruy relative selection:bg-gold-500 selection:text-burgundy-950 overflow-x-hidden">
      {/* Configurable Full-Page Background (Image or Video with smart audio) */}
      <HomeScreenBackground isEnvelopeOpen={isEnvelopeOpen} />

      {/* Falling Lotus Petals & Gold Sparkles */}
      <FallingPetals />

      {/* Grand Cycle Sparkle Opening Effect (when opening home) */}
      <CycleSparkleOverlay isActive={isCycleSparkleActive} />

      {/* First Page / Cinematic Angkor Landing Cover */}
      <EnvelopeCover
        isOpen={isEnvelopeOpen}
        onOpen={handleOpenEnvelope}
      />

      {/* Floating Music Controller (Placed after EnvelopeCover with higher stacking) */}
      <MusicPlayer autoPlayTrigger={shouldAutoPlayMusic} />

      {/* Floating Scroll To Top Button (Appears when scrolled down) */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="ឡើងទៅលើ"
        title="ឡើងទៅលើ (Scroll to Top)"
        className={`fixed bottom-6 left-4 sm:bottom-6 sm:left-6 z-40 p-3 rounded-full bg-white/95 border border-primary-200 text-primary-900 shadow-lg hover:bg-primary-50 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer ${
          showScrollTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-5 h-5 text-primary-700" />
      </button>

      {/* Main Wedding Invitation Ceremony View - Pure GPU Opacity+Translate Entrance (Zero Blur Jank) */}
      <main 
        className={`relative z-10 max-w-3xl mx-auto min-h-screen pb-12 px-3 sm:px-5 ${
          isOpeningDone && isEnvelopeOpen
            ? 'opacity-100 pointer-events-auto'
            : `transition-[opacity,transform] duration-[1100ms] ${
                isEnvelopeOpen 
                  ? 'opacity-100 translate-y-0 pointer-events-auto' 
                  : 'opacity-0 translate-y-4 pointer-events-none'
              }`
        }`}
        style={!isOpeningDone ? {
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform, opacity',
        } : undefined}
      >
        {/* Top Auspicious Header & Formal Blessing with Staggered Entrance */}
        <HeaderBlessing isRevealed={isEnvelopeOpen} />

        {/* Bride & Groom + Parents Introduction */}
        <ScrollReveal direction="up" delay={80}>
          <CoupleSection />
        </ScrollReveal>

        {/* Continuous Khmer Kbach Ribbon */}
        <KbachVineRibbon className="my-2" />

        {/* Live Countdown & Calendar Saver */}
        <ScrollReveal direction="up" delay={60}>
          <CountdownTimer />
        </ScrollReveal>

        {/* Traditional Ceremony Program / Schedule */}
        <ScrollReveal direction="up" delay={60}>
          <ScheduleSection />
        </ScrollReveal>

        {/* Continuous Khmer Kbach Ribbon */}
        <KbachVineRibbon className="my-2" />

        {/* Reception Venue & Google Maps Navigation */}
        <ScrollReveal direction="up" delay={60}>
          <VenueMap />
        </ScrollReveal>

        {/* Pre-wedding Photo Gallery & Lightbox */}
        <ScrollReveal direction="up" delay={60}>
          <GallerySection />
        </ScrollReveal>

        {/* Continuous Khmer Kbach Ribbon */}
        <KbachVineRibbon className="my-2" />

        {/* RSVP Attendance Confirmation (Hidden when showRsvp is false) */}
        {weddingData.features?.showRsvp && (
          <>
            <ScrollReveal direction="up" delay={60}>
              <RsvpSection />
            </ScrollReveal>
            <KbachVineRibbon className="my-2" />
          </>
        )}

        {/* KHQR Gift / Banking Token */}
        <ScrollReveal direction="up" delay={60}>
          <KhqrGiftModal />
        </ScrollReveal>

        {/* Guest Blessings & Wishes Wall */}
        <ScrollReveal direction="up" delay={60}>
          <WishesWall />
        </ScrollReveal>

        {/* Closing Thank-You & Monogram */}
        <ScrollReveal direction="up" delay={60}>
          <FooterBlessing onReopenEnvelope={handleReopenEnvelope} />
        </ScrollReveal>

      </main>
    </div>
  );
};

export default App;
