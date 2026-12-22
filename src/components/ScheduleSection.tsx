import React, { useState } from 'react';
import { weddingData } from '../config/weddingConfig';
import { KhmerCorner, KhmerDivider, KbachPhkaChan, KhmerCardBackground } from './KhmerMotif';
import { 
  Coffee, 
  Gift, 
  Flame, 
  Scissors, 
  Heart, 
  Camera, 
  Cake, 
  Music, 
  Sun, 
  Moon,
  Clock
} from 'lucide-react';

export const ScheduleSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'morning' | 'evening'>('morning');

  const getIcon = (iconName: string) => {
    const iconClass = "w-5 h-5 text-primary-600";
    switch (iconName) {
      case 'coffee': return <Coffee className={iconClass} />;
      case 'gift': return <Gift className={iconClass} />;
      case 'flame': return <Flame className={iconClass} />;
      case 'scissors': return <Scissors className={iconClass} />;
      case 'heart': return <Heart className={iconClass} />;
      case 'camera': return <Camera className={iconClass} />;
      case 'cake': return <Cake className={iconClass} />;
      case 'music': return <Music className={iconClass} />;
      default: return <Clock className={iconClass} />;
    }
  };

  const currentSchedule = activeTab === 'morning' ? weddingData.schedules.morning : weddingData.schedules.evening;

  return (
    <section className="relative my-6 sm:my-8 w-full max-w-3xl mx-auto">
      <div className="relative rounded-3xl card-luxury-light p-5 sm:p-10 overflow-hidden">
        {/* Subtle Embossed Khmer Silk Watermark */}
        <KhmerCardBackground patternOpacity={0.05} watermarkOpacity={0.04} watermarkSize="w-72 sm:w-96 h-72 sm:h-96" />
        
        {/* Corner Motifs */}
        <KhmerCorner className="absolute khmer-corner-tl text-gold-500 opacity-55" size={34} />
        <KhmerCorner className="absolute khmer-corner-tr text-gold-500 opacity-55" size={34} />
        <KhmerCorner className="absolute khmer-corner-bl text-gold-500 opacity-55" size={34} />
        <KhmerCorner className="absolute khmer-corner-br text-gold-500 opacity-55" size={34} />

        {/* Section Title */}
        <div className="text-center relative z-10 mb-6 flex flex-col items-center">
          <KbachPhkaChan size={34} className="mb-2" />
          <span className="text-[11px] uppercase tracking-widest text-primary-600 font-semibold">
            Wedding Program
          </span>
          <h2 className="font-moul text-xl sm:text-3xl text-primary-900 mt-1 leading-[1.6]">
            កម្មវិធីសិរីមង្គលអាពាហ៍ពិពាហ៍
          </h2>
          <KhmerDivider className="my-3.5" />
        </div>

        {/* Tab Switcher: Morning vs Evening */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 mb-8 relative z-10 w-full max-w-lg mx-auto">
          <button
            onClick={() => setActiveTab('morning')}
            className={`w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-kantumruy text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'morning'
                ? 'btn-primary-pink border border-pink-200/80 scale-[1.02]'
                : 'bg-white text-stone-700 hover:text-primary-800 border border-primary-200/80 hover:border-primary-300 shadow-sm'
            }`}
          >
            <Sun className={`w-4 h-4 flex-shrink-0 ${activeTab === 'morning' ? 'text-gold-200' : 'text-primary-500'}`} />
            <span>កម្មវិធីពេលព្រឹក (ពិធីប្រពៃណី)</span>
          </button>

          <button
            onClick={() => setActiveTab('evening')}
            className={`w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-kantumruy text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
              activeTab === 'evening'
                ? 'btn-primary-pink border border-pink-200/80 scale-[1.02]'
                : 'bg-white text-stone-700 hover:text-primary-800 border border-primary-200/80 hover:border-primary-300 shadow-sm'
            }`}
          >
            <Moon className={`w-4 h-4 flex-shrink-0 ${activeTab === 'evening' ? 'text-gold-200' : 'text-primary-500'}`} />
            <span>កម្មវិធីពេលល្ងាច (ពិសាភោជនាហារ)</span>
          </button>
        </div>

        {/* Timeline List */}
        <div className="relative z-10 max-w-2xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-5 sm:left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-primary-300 via-primary-400 to-primary-200 opacity-50" />

          <div className="space-y-4 sm:space-y-5">
            {currentSchedule.map((item, index) => (
              <div 
                key={index} 
                className="relative flex items-start gap-3 sm:gap-5 group"
              >
                {/* Timeline Icon Node */}
                <div className="relative z-10 flex-shrink-0 w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-primary-50 border border-primary-200 shadow-sm flex items-center justify-center group-hover:scale-105 group-hover:border-primary-400 transition-all duration-300">
                  {getIcon(item.iconName)}
                </div>

                {/* Content Box */}
                <div className="flex-1 bg-white/95 rounded-2xl p-4 sm:p-5 border border-primary-100/90 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-primary-800 text-pink-50 text-xs font-semibold font-kantumruy">
                      {item.timeKhmer}
                    </span>
                    <span className="text-[11px] text-stone-400 font-mono">
                      {item.time}
                    </span>
                  </div>

                  <h3 className="font-moul text-base sm:text-lg text-primary-900 leading-relaxed">
                    {item.titleKhmer}
                  </h3>
                  <p className="text-xs text-stone-500 font-light italic mb-1.5">
                    {item.titleEn}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-700 font-kantumruy leading-relaxed">
                    {item.descriptionKhmer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
