import React from 'react';
import { weddingData } from '../config/weddingConfig';
import { KhmerDivider, KbachPhkaChan, KhmerCardBackground } from './KhmerMotif';
import { RoyalMonogramSeal } from './RoyalMonogramSeal';
import { Mail, ArrowUp, Heart } from 'lucide-react';

interface FooterBlessingProps {
  onReopenEnvelope: () => void;
}

export const FooterBlessing: React.FC<FooterBlessingProps> = ({ onReopenEnvelope }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { groom, bride } = weddingData.couple;

  return (
    <footer className="relative rounded-3xl p-6 sm:p-12 bg-primary-gradient text-white overflow-hidden text-center my-6 sm:my-8 border border-pink-200/40 shadow-royal w-full max-w-3xl mx-auto">
      {/* Subtle Embossed Khmer Silk Watermark */}
      <KhmerCardBackground patternOpacity={0.08} watermarkOpacity={0.06} watermarkSize="w-64 sm:w-80 h-64 sm:h-80" />

      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[550px] h-[320px] bg-[radial-gradient(ellipse_at_bottom,rgba(255,228,240,0.16)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4">
        {/* Couple Transparent Calligraphy Emblem with Kbach Phka Chan */}
        <div className="flex flex-col items-center mb-4">
          <KbachPhkaChan size={36} className="mb-3" />
          <RoyalMonogramSeal size="lg" variant="light" monogram="ភឹម ចំរើន & សុខ ពេជ្រសុម៉ាលី" />
        </div>

        <h3 className="font-moul text-xl sm:text-2xl text-gold-bright mb-2 leading-relaxed">
          សូមអរព្រះគុណ និងអរគុណ
        </h3>

        <p className="text-xs sm:text-sm text-pink-50/95 font-kantumruy leading-relaxed mb-6 max-w-lg mx-auto">
          យើងខ្ញុំជាសាមីខ្លួន និងមាតាបិតាទាំងសងខាង សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅបំផុត ចំពោះវត្តមានដ៏ឧត្តុង្គឧត្តម និងពរជ័យដ៏ពិសិដ្ឋរបស់ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី អ្នកនាងកញ្ញា ដែលបានផ្តល់កិត្តិយសអញ្ជើញចូលរួមក្នុងពិធីមង្គលការរបស់យើងខ្ញុំ។
        </p>

        <KhmerDivider className="my-6" />

        {/* Action Controls: Re-open envelope & Back to top */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
          <button
            onClick={onReopenEnvelope}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-pink-200/45 text-white text-xs font-kantumruy font-medium transition-all cursor-pointer shadow-sm backdrop-blur-sm active:scale-95"
          >
            <Mail className="w-4 h-4 text-gold-300" />
            <span>មើលសំបុត្រឡើងវិញ (View Envelope)</span>
          </button>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-pink-200/45 text-white text-xs font-kantumruy font-medium transition-all cursor-pointer shadow-sm backdrop-blur-sm active:scale-95"
          >
            <ArrowUp className="w-4 h-4 text-gold-300" />
            <span>ត្រឡប់ទៅលើ (Back to Top)</span>
          </button>
        </div>

        <div className="text-[11px] text-pink-100/80 font-kantumruy space-y-1">
          <p className="flex items-center justify-center gap-1.5 text-xs text-white font-medium">
            <span>{groom.nameKhmer}</span>
            <Heart className="w-3.5 h-3.5 text-pink-300 fill-pink-300" />
            <span>{bride.nameKhmer}</span>
          </p>
          <p className="font-mono text-[10px] text-pink-100/70 tracking-wider">
            © 2027 {groom.nameEn.toUpperCase()} & {bride.nameEn.toUpperCase()} • TAKEO, CAMBODIA
          </p>
        </div>
      </div>
    </footer>
  );
};
export default FooterBlessing;
