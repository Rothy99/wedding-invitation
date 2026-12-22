import React from 'react';
import { weddingData } from '../config/weddingConfig';
import { KhmerCorner, KbachPhkaChan } from './KhmerMotif';

export const CoupleSection: React.FC = () => {
  const { groom, bride } = weddingData.couple;

  return (
    <section id="couple-section" className="relative my-6 sm:my-8 w-full max-w-3xl mx-auto scroll-mt-6">
      {/* Grand Card Container with Authentic Pre-Wedding Couple Portrait as Background */}
      <div 
        className="relative min-h-[600px] sm:min-h-[680px] md:min-h-[740px] rounded-3xl overflow-hidden border border-pink-200/90 shadow-[0_20px_48px_-12px_rgba(131,24,67,0.22),0_4px_20px_rgba(244,114,182,0.14)] bg-[#FFF5F8] select-none flex flex-col justify-between"
      >
        {/* Background Image: Couple Pre-Wedding Portrait */}
        <img
          src="/full_image/IMG_4863.JPG"
          alt={`${groom.nameKhmer} និង ${bride.nameKhmer}`}
          className="absolute inset-0 w-full h-full object-cover object-[center_18%] pointer-events-none"
        />

        {/* Ultra-Subtle Soft Light Mist (keeps photo bright, natural, and crisp) */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/25 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#FFF5F8]/45 via-white/10 to-transparent z-10 pointer-events-none" />

        {/* Intricate Khmer Corner Ornaments in Gold */}
        <KhmerCorner className="absolute khmer-corner-tl text-gold-400 opacity-90 drop-shadow z-20 pointer-events-none" size={28} />
        <KhmerCorner className="absolute khmer-corner-tr text-gold-400 opacity-90 drop-shadow z-20 pointer-events-none" size={28} />
        <KhmerCorner className="absolute khmer-corner-bl text-gold-400 opacity-90 drop-shadow z-20 pointer-events-none" size={28} />
        <KhmerCorner className="absolute khmer-corner-br text-gold-400 opacity-90 drop-shadow z-20 pointer-events-none" size={28} />

        {/* Inner Fine Luminous Border */}
        <div className="absolute inset-2 sm:inset-3 rounded-2xl border border-white/50 pointer-events-none z-20" />

        {/* Top Header - Clean Crystal Frosted Glass Pill */}
        <div className="relative z-20 pt-4 sm:pt-6 px-3 sm:px-6 text-center flex flex-col items-center">
          <div className="relative overflow-hidden inline-flex flex-col items-center px-5 sm:px-7 py-2 sm:py-2.5 rounded-2xl glass-crystal-light">
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-primary-600">
                <KbachPhkaChan size={14} />
                <span className="text-[9px] sm:text-[11px] uppercase tracking-widest text-primary-600 font-semibold">
                  The Wedding of Two Families
                </span>
                <KbachPhkaChan size={14} />
              </div>
              <h2 className="font-moul text-base sm:text-xl md:text-2xl text-primary-900 mt-0.5 leading-normal">
                មាតាបិតា និងគូស្វាមីភរិយាថ្មី
              </h2>
            </div>
          </div>
        </div>

        {/* HERO WINDOW: Clear, unobstructed view of the couple */}
        <div className="relative z-10 flex-1 min-h-[190px] sm:min-h-[230px] md:min-h-[270px] pointer-events-none" />

        {/* PARENTS & COUPLE ZONE: Side-by-Side 2-Column Clean Crystal Frosted Glass Cards */}
        <div className="relative z-20 px-2.5 sm:px-5 pb-3 sm:pb-5 flex flex-col gap-2 sm:gap-3">
          <div className="grid grid-cols-2 gap-2 sm:gap-3.5 text-center">
            
            {/* Groom's Side (ខាងកូនប្រុស - Left) */}
            <div className="relative overflow-hidden flex flex-col items-center justify-between p-3 sm:p-4 md:p-5 rounded-2xl glass-crystal-light transition-all duration-300">
              {/* Subtle top-left glass reflection sheen */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/45 via-transparent to-transparent pointer-events-none rounded-2xl" />

              <div className="relative z-10 flex flex-col items-center w-full">
                {/* Rose Pink Pill Badge */}
                <span className="inline-block px-2.5 sm:px-4 py-1 rounded-full btn-primary-pink border border-pink-200/70 text-[10px] sm:text-xs md:text-sm font-bold mb-2">
                  មាតាបិតាខាងកូនប្រុស
                </span>

                {/* Parents' Names */}
                <div className="space-y-0.5 sm:space-y-1 font-regular font-bold text-stone-800">
                  <p className="text-[11px] sm:text-sm md:text-base leading-snug">{groom.fatherKhmer}</p>
                  <p className="text-[11px] sm:text-sm md:text-base leading-snug">{groom.motherKhmer}</p>
                </div>
                
                {/* Delicate Rose-Gold Hairline Divider */}
                <div className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-primary-300 to-transparent my-1.5 sm:my-2.5" />
                
                {/* Title */}
                <span className="text-[10px] sm:text-xs text-primary-600 font-bold">{groom.titleKhmer}</span>

                {/* Groom Name */}
                <h3 className="font-moul text-[13px] sm:text-lg md:text-xl text-primary-900 mt-0.5 leading-relaxed font-bold">
                  {groom.nameKhmer}
                </h3>
                <p className="text-[8px] sm:text-[10px] md:text-xs text-primary-700/80 tracking-wider font-semibold uppercase mt-0.5">
                  {groom.nameEn}
                </p>
              </div>
            </div>

            {/* Bride's Side (ខាងកូនស្រី - Right) */}
            <div className="relative overflow-hidden flex flex-col items-center justify-between p-3 sm:p-4 md:p-5 rounded-2xl glass-crystal-light transition-all duration-300">
              {/* Subtle top-left glass reflection sheen */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/45 via-transparent to-transparent pointer-events-none rounded-2xl" />

              <div className="relative z-10 flex flex-col items-center w-full">
                {/* Rose Pink Pill Badge */}
                <span className="inline-block px-2.5 sm:px-4 py-1 rounded-full btn-primary-pink border border-pink-200/70 text-[10px] sm:text-xs md:text-sm font-bold mb-2">
                  មាតាបិតាខាងកូនស្រី
                </span>

                {/* Parents' Names */}
                <div className="space-y-0.5 sm:space-y-1 font-regular font-bold text-stone-800">
                  <p className="text-[11px] sm:text-sm md:text-base leading-snug">{bride.fatherKhmer}</p>
                  <p className="text-[11px] sm:text-sm md:text-base leading-snug">{bride.motherKhmer}</p>
                </div>
                
                {/* Delicate Rose-Gold Hairline Divider */}
                <div className="w-10 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-primary-300 to-transparent my-1.5 sm:my-2.5" />
                
                {/* Title */}
                <span className="text-[10px] sm:text-xs text-primary-600 font-bold">{bride.titleKhmer}</span>

                {/* Bride Name */}
                <h3 className="font-moul text-[13px] sm:text-lg md:text-xl text-primary-900 mt-0.5 leading-relaxed font-bold">
                  {bride.nameKhmer}
                </h3>
                <p className="text-[8px] sm:text-[10px] md:text-xs text-primary-700/80 tracking-wider font-semibold uppercase mt-0.5">
                  {bride.nameEn}
                </p>
              </div>
            </div>

          </div>

          {/* Heartfelt Khmer Couple Love Vow */}
          <div className="relative overflow-hidden px-3.5 py-2 sm:py-2.5 rounded-xl glass-crystal-light text-center">
            <p className="font-regular text-[10px] sm:text-xs md:text-sm italic leading-relaxed text-primary-900 font-medium">
              «ពីថ្ងៃដែលបានជួបគ្នា ដឹងច្បាស់ថាជាគូព្រេង ឆ្លងកាត់រាល់ឧបសគ្គ កាន់ដៃគ្នារហូតដល់ថ្ងៃមង្គល»
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CoupleSection;
