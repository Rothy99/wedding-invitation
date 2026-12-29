import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Music, Video } from 'lucide-react';
import { weddingData } from '../config/weddingConfig';
import { backgroundConfig } from '../config/backgroundConfig';
import { weddingAudio } from '../utils/audioManager';

interface MusicPlayerProps {
  autoPlayTrigger?: boolean;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);

  const isVideoMode = backgroundConfig.type === 'video' && backgroundConfig.video.hasAudio;

  useEffect(() => {
    const unsubscribe = weddingAudio.subscribe((playing, blocked) => {
      setIsPlaying(playing);
      setIsBlocked(blocked);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (autoPlayTrigger) {
      weddingAudio.play();
    }
  }, [autoPlayTrigger]);

  const handlePlay = () => {
    weddingAudio.play();
  };

  const togglePlay = () => {
    weddingAudio.toggle();
  };

  const displayTitle = isVideoMode ? 'សំឡេងវីដេអូ (Video Sound)' : weddingData.music.title;

  return (
    <>
      {/* Floating Bottom Music Controller */}
      <div className="fixed bottom-6 right-4 sm:bottom-6 sm:right-6 z-[60] flex items-center gap-2">
        {/* Music Pill & Sound Waves */}
        {isPlaying ? (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-900/90 backdrop-blur-xl border border-pink-200/50 border-t-white/35 text-white text-xs shadow-[0_8px_22px_rgba(131,24,67,0.38),inset_0_1px_1px_rgba(255,255,255,0.25)] animate-fadeIn max-w-[200px] sm:max-w-xs">
            {isVideoMode ? (
              <Video className="w-3.5 h-3.5 text-pink-200 animate-pulse flex-shrink-0" />
            ) : (
              <Music className="w-3.5 h-3.5 text-pink-200 animate-bounce flex-shrink-0" />
            )}
            <span className="font-kantumruy font-medium text-[10px] sm:text-[11px] leading-[1.7] truncate max-w-[95px] sm:max-w-[160px]">
              {displayTitle}
            </span>
            {/* Animated sound equalizer bars */}
            <div className="flex items-end gap-0.5 h-3.5 ml-1">
              <span className="w-0.5 bg-pink-200 rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-2" />
              <span className="w-0.5 bg-pink-200 rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-3.5" />
              <span className="w-0.5 bg-pink-200 rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-1.5" />
              <span className="w-0.5 bg-pink-200 rounded-full animate-[pulse_1s_ease-in-out_infinite] h-3" />
            </div>
          </div>
        ) : (
          (autoPlayTrigger || isBlocked) && (
            <button
              onClick={handlePlay}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full btn-primary-pink backdrop-blur-md text-white text-xs font-semibold border border-pink-200/70 animate-pulse transition-all cursor-pointer"
              title={isVideoMode ? 'ចុចដើម្បីបើកសំឡេងវីដេអូ' : 'ចុចដើម្បីបើកភ្លេង'}
            >
              {isVideoMode ? (
                <Video className="w-3.5 h-3.5 text-pink-100" />
              ) : (
                <Music className="w-3.5 h-3.5 text-pink-100" />
              )}
              <span className="font-kantumruy text-[11px]">
                {isVideoMode ? 'ចុចបើកសំឡេងវីដេអូ' : 'ចុចស្តាប់បទចម្រៀង'}
              </span>
            </button>
          )
        )}

        {/* Floating Action Button */}
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? 'បិទសំឡេង' : 'បើកសំឡេង'}
          title={isPlaying ? 'បិទសំឡេង (Mute)' : 'បើកសំឡេង (Unmute)'}
          className={`relative p-3 rounded-full border shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer ${
            isPlaying
              ? 'bg-primary-800/95 backdrop-blur-xl border-pink-200/70 border-t-white/40 text-white shadow-[0_8px_22px_rgba(131,24,67,0.4),inset_0_1px_1.5px_rgba(255,255,255,0.3)]'
              : 'bg-white/95 backdrop-blur-xl border-primary-200 text-primary-800 shadow-md hover:border-primary-400'
          }`}
        >
          {isPlaying && (
            <span className="absolute inset-0 rounded-full border border-pink-200 animate-ping opacity-30" />
          )}

          {isPlaying ? (
            <Volume2 className="w-5 h-5 text-white" />
          ) : (
            <VolumeX className="w-5 h-5 text-primary-700" />
          )}
        </button>
      </div>
    </>
  );
};
export default MusicPlayer;
