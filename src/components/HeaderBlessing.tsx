import React, { useState, useEffect } from 'react';
import { KhmerDivider, KhmerCorner, KbachPhkaChan, KhmerCardBackground } from './KhmerMotif';
import { RoyalMonogramSeal } from './RoyalMonogramSeal';
import { weddingData } from '../config/weddingConfig';
import { UserCheck, ChevronDown, Calendar, MapPin, Moon } from 'lucide-react';

interface HeaderBlessingProps {
  isRevealed?: boolean;
}

export const HeaderBlessing: React.FC<HeaderBlessingProps> = ({ isRevealed = true }) => {
  const [guestName, setGuestName] = useState<string>('');
  const { event } = weddingData;

  // Read guest name if provided in URL parameter (?to=..., ?name=..., ?guest=...)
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

  return (
    <header className="relative pt-4 sm:pt-8 text-center w-full max-w-3xl mx-auto">
      {/* Soft Luminous White-Blush Backdrop Halo for Clean Title Legibility */}
      <div 
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-96 h-52 bg-[radial-gradient(circle,rgba(255,255,255,0.68)_0%,rgba(255,241,246,0.3)_55%,transparent_75%)] rounded-full pointer-events-none transition-opacity duration-1000 ${
          isRevealed ? 'opacity-100' : 'opacity-0'
        }`} 
      />

      {/* Traditional Khmer Golden Pediment Motif (ក្បាច់ផ្តែរ/ក្បាច់រចនារាជវាំង) */}
      <div 
        className={`relative flex justify-center mb-1 transition-all duration-700 delay-150 ease-out ${
          isRevealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'
        }`}
      >
        <img
          src="/khmer_pediment_gold.png"
          alt="ក្បាច់រចនាខ្មែរ"
          className="w-56 sm:w-72 h-auto object-contain drop-shadow-[0_4px_16px_rgba(212,175,55,0.45)] hover:scale-105 transition-transform duration-500 pointer-events-none"
        />
      </div>

      {/* Main Calligraphic Title in Moul Font */}
      <div 
        className={`relative mt-1 mb-3 transition-all duration-700 delay-300 ease-out ${
          isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        }`}
      >
        <h1 
          className="font-moul text-3xl sm:text-4xl md:text-5xl text-primary-900 tracking-normal leading-[1.7] sm:leading-[1.8]"
          style={{
            textShadow: '0 2px 10px rgba(255, 255, 255, 0.95), 0 4px 16px rgba(154, 22, 76, 0.18)',
            letterSpacing: '0',
          }}
        >
          {event.titleKhmer}
        </h1>
        <p 
          className="font-moul text-lg sm:text-2xl text-primary-700 mt-1 tracking-normal leading-relaxed"
          style={{
            textShadow: '0 1px 6px rgba(255, 255, 255, 0.9)',
            letterSpacing: '0',
          }}
        >
          លិខិតគោរពអញ្ជើញ
        </p>

        {/* Auspicious Solar Date, Khmer Lunar Date & Venue Quick Badges */}
        <div className="flex flex-col items-center justify-center gap-2 mt-3.5 text-xs font-kantumruy px-2">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-primary-200/90 text-primary-900 shadow-sm">
              <Calendar className="w-3.5 h-3.5 text-primary-600 flex-shrink-0" />
              <span className="font-semibold">{event.solarDateKhmer}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-primary-200/90 text-primary-900 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-primary-600 flex-shrink-0" />
              <span className="font-semibold">{event.venueNameKhmer}</span>
            </div>
          </div>

          {/* Traditional Khmer Lunar Date Badge (ចន្ទគតិ) */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-primary-200/90 text-primary-800 shadow-sm text-[11px] sm:text-xs">
            <Moon className="w-3.5 h-3.5 text-primary-500 flex-shrink-0" />
            <span className="font-medium text-center">{event.lunarDateKhmer}</span>
          </div>
        </div>
      </div>

      {/* Traditional Kbach Phka Chan & Filigree Divider */}
      <KhmerDivider className="my-5" />

      {/* Formal Respectful Guest Address Card (Clean Pearlescent Blush Card) */}
      <div 
        className={`relative rounded-3xl card-luxury-light p-5 sm:p-9 overflow-hidden transition-all duration-800 delay-350 ease-out ${
          isRevealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-[0.98]'
        }`}
      >
        {/* Subtle Embossed Khmer Silk Watermark */}
        <KhmerCardBackground patternOpacity={0.05} watermarkOpacity={0.04} watermarkSize="w-64 sm:w-80 h-64 sm:h-80" />

        {/* Intricate Khmer Corner Motifs */}
        <KhmerCorner className="absolute khmer-corner-tl text-gold-500 opacity-60" size={32} />
        <KhmerCorner className="absolute khmer-corner-tr text-gold-500 opacity-60" size={32} />
        <KhmerCorner className="absolute khmer-corner-bl text-gold-500 opacity-60" size={32} />
        <KhmerCorner className="absolute khmer-corner-br text-gold-500 opacity-60" size={32} />

        {/* Delicate Inner Border */}
        <div className="absolute inset-2.5 sm:inset-3.5 rounded-2xl border border-primary-200/50 pointer-events-none" />

        {/* Couple Transparent Calligraphy Emblem */}
        <div className="flex justify-center mb-3">
          <RoyalMonogramSeal size="sm" variant="dark" monogram="ភឹម ចំរើន & សុខ ពេជ្រសុម៉ាលី" />
        </div>

        {/* Card Content */}
        <div className="relative z-10 space-y-2.5">
          {/* Personalized Guest Badge if provided */}
          {guestName && (
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full btn-primary-pink border border-pink-200/70 text-xs sm:text-sm font-kantumruy font-bold mb-2 animate-fadeIn">
              <UserCheck className="w-3.5 h-3.5 text-pink-100" />
              <span>សូមគោរពអញ្ជើញ៖ {guestName}</span>
            </div>
          )}

          <p className="font-kantumruy text-sm sm:text-base text-stone-700 leading-relaxed font-normal">
            យើងខ្ញុំមានកិត្តិយសដ៏ខ្ពង់ខ្ពស់ សូមគោរពអញ្ជើញ
          </p>

          <p className="font-kantumruy text-base sm:text-lg md:text-xl text-primary-900 leading-[1.9] tracking-normal py-0.5">
            {guestName ? (
              <span className="font-moul text-lg sm:text-xl text-primary-800 leading-[1.9] inline-block">
                {guestName}
              </span>
            ) : (
              <span>ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា</span>
            )}
          </p>

          <p className="font-kantumruy text-xs sm:text-sm md:text-base text-stone-700 leading-loose max-w-lg mx-auto">
            អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យសិរីមង្គល ក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍កូនប្រុស-កូនស្រីរបស់យើងខ្ញុំ
          </p>

          {/* Auspicious Khmer Four Blessings */}
          <div className="pt-2 text-[11px] sm:text-xs text-primary-700 font-kantumruy font-semibold tracking-normal">
            ✧ អាយុ វណ្ណៈ សុខៈ ពលៈ កុំបីឃ្លៀងឃ្លាតឡើយ ✧
          </div>
        </div>

        {/* Bottom Delicate Kbach Accent */}
        <div className="flex justify-center mt-3.5 pt-1">
          <KbachPhkaChan size={24} className="opacity-85" />
        </div>
      </div>

      {/* Auspicious Scroll Down Action Button */}
      <div 
        className={`flex flex-col items-center justify-center my-5 transition-all duration-700 delay-500 ease-out ${
          isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <button
          onClick={() => {
            const coupleEl = document.getElementById('couple-section');
            if (coupleEl) {
              coupleEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              window.scrollBy({ top: 480, behavior: 'smooth' });
            }
          }}
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-primary-50 active:scale-95 border border-primary-300/80 text-primary-800 text-xs sm:text-sm font-kantumruy font-bold shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary-400"
          title="ចុចដើម្បីអូសចុះក្រោមដោយរលូន"
        >
          <span className="tracking-normal">អូសចុះក្រោមដើម្បីទស្សនា</span>
          <ChevronDown className="w-4 h-4 text-primary-600 animate-bounce group-hover:text-primary-700 flex-shrink-0" />
        </button>
      </div>
    </header>
  );
};
export default HeaderBlessing;
