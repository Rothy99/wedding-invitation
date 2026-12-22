import React from 'react';
import { weddingData } from '../config/weddingConfig';
import { KhmerCorner, KbachPhkaChan, KhmerCardBackground } from './KhmerMotif';
import { Gift, Send, ShieldCheck } from 'lucide-react';

const formatTelegramUrl = (handle: string): string => {
  const trimmed = handle.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://t.me/${trimmed.replace(/^@/, '')}`;
};

export const KhqrGiftModal: React.FC = () => {
  const { groom, bride } = weddingData.couple;

  return (
    <section className="relative my-6 sm:my-8 w-full max-w-3xl mx-auto">
      {/* Direct Telegram Wedding Gift & Contact Banner (Zero Public QR Exposure) */}
      <div className="relative rounded-3xl bg-primary-gradient text-white p-6 sm:p-10 shadow-royal border border-pink-200/40 overflow-hidden text-center">
        
        {/* Subtle Embossed Khmer Silk Watermark */}
        <KhmerCardBackground patternOpacity={0.08} watermarkOpacity={0.06} watermarkSize="w-64 sm:w-80 h-64 sm:h-80" />

        {/* Corner Motifs */}
        <KhmerCorner className="absolute khmer-corner-tl text-gold-300/65" size={34} />
        <KhmerCorner className="absolute khmer-corner-tr text-gold-300/65" size={34} />
        <KhmerCorner className="absolute khmer-corner-bl text-gold-300/65" size={34} />
        <KhmerCorner className="absolute khmer-corner-br text-gold-300/65" size={34} />

        <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
          <KbachPhkaChan size={36} className="mb-2" />
          <div className="w-14 h-14 rounded-2xl bg-white/15 border border-pink-200/40 text-gold-200 flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
            <Gift className="w-7 h-7 text-gold-300 animate-bounce" />
          </div>

          <h3 className="font-moul text-xl sm:text-2xl text-gold-bright mb-2 leading-relaxed">
            ចំណងដៃសិរីមង្គល
          </h3>
          <p className="text-xs sm:text-sm text-pink-50/95 font-kantumruy mb-6 leading-relaxed">
            វត្តមានរបស់លោកអ្នក គឺជាកាដូដ៏មានតម្លៃបំផុតសម្រាប់យើងខ្ញុំ។ ប្រសិនបើលោកអ្នកមានបំណងផ្ញើពរជ័យ ឬចងដៃពីចម្ងាយ ដើម្បីសុវត្ថិភាពខ្ពស់ សូមទាក់ទងផ្ទាល់តាមរយៈ Telegram របស់កូនកំលោះ ឬកូនក្រមុំខាងក្រោម។
          </p>

          {/* Direct Telegram Buttons (Groom & Bride) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md">
            <a
              href={formatTelegramUrl(groom.telegram)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-pink-50 text-primary-900 font-medium font-kantumruy text-xs sm:text-sm shadow-lg border border-pink-100 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#0088cc] flex-shrink-0" />
              <span>Telegram {groom.nameKhmer}</span>
            </a>

            <a
              href={formatTelegramUrl(bride.telegram)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-pink-50 text-primary-900 font-medium font-kantumruy text-xs sm:text-sm shadow-lg border border-pink-100 hover:scale-[1.03] active:scale-95 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#0088cc] flex-shrink-0" />
              <span>Telegram {bride.nameKhmer}</span>
            </a>
          </div>

          {/* Security Trust Note */}
          <div className="mt-5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 border border-pink-200/30 text-[10.5px] sm:text-xs text-pink-50/95 font-kantumruy backdrop-blur-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-300 flex-shrink-0" />
            <span>ដើម្បីសុវត្ថិភាព យើងខ្ញុំមិនដាក់បង្ហាញ QR Code ជាសាធារណៈឡើយ</span>
          </div>
        </div>
      </div>
    </section>
  );
};
export default KhqrGiftModal;
