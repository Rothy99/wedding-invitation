import React, { useState, useEffect, useMemo } from 'react';
import { weddingData, type GalleryPhoto } from '../config/weddingConfig';
import { fullImageAlbum } from 'virtual:full-image-album';
import { KhmerCorner, KhmerDivider, KbachPhkaChan, KhmerCardBackground } from './KhmerMotif';
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const ALBUM_CAPTIONS: Array<{ captionKhmer: string; captionEn: string }> = [
  { captionKhmer: 'ស្នេហានិរន្តរ៍ ចំណងនិស្ស័យ', captionEn: 'Eternal Love & Destined Bond' },
  { captionKhmer: 'ពេលវេលាដ៏មានតម្លៃបំផុត', captionEn: 'The Most Precious Moments' },
  { captionKhmer: 'ក្ដីសុខ និងស្នាមញញឹមនៃគ្រួសារថ្មី', captionEn: 'Happiness & Bright Beginnings' },
  { captionKhmer: 'ដំណើរជីវិតរួមគ្នាដោយក្តីស្រឡាញ់', captionEn: 'Walking Together Forever' },
  { captionKhmer: 'សច្ចាប្រណិធាននៃក្តីស្រឡាញ់', captionEn: 'Vows of Lifelong Devotion' },
  { captionKhmer: 'ពរជ័យ និងសិរីមង្គលអាពាហ៍ពិពាហ៍', captionEn: 'Blessings and Joy' },
  { captionKhmer: 'ចិញ្ចៀនភ្ជាប់និស្ស័យគូជីវិត', captionEn: 'Rings of Eternal Promise' },
  { captionKhmer: 'សម្រស់ប្រពៃណីខ្មែរដ៏ឧត្តុង្គឧត្តម', captionEn: 'Timeless Khmer Heritage' },
  { captionKhmer: 'អនុស្សាវរីយ៍ផ្អែមល្ហែមជារៀងរហូត', captionEn: 'Sweetest Memories Forever' },
  { captionKhmer: 'កាន់ដៃគ្នាឆ្ពោះទៅអនាគតដ៏ភ្លឺស្វាង', captionEn: 'Hand in Hand Into Forever' },
];

export const GallerySection: React.FC = () => {
  const photos: GalleryPhoto[] = useMemo(() => {
    if (fullImageAlbum.length > 0) {
      return fullImageAlbum.map((item, idx) => {
        const caption = ALBUM_CAPTIONS[idx % ALBUM_CAPTIONS.length];
        return {
          url: item.url,
          captionKhmer: caption.captionKhmer,
          captionEn: caption.captionEn,
        };
      });
    }
    return weddingData.gallery;
  }, []);

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedPhotoIndex(index);
  };

  const closeLightbox = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length);
    }
  };

  const prevPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length);
    }
  };

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowRight') setSelectedPhotoIndex((prev) => (prev !== null ? (prev + 1) % photos.length : null));
      else if (e.key === 'ArrowLeft') setSelectedPhotoIndex((prev) => (prev !== null ? (prev - 1 + photos.length) % photos.length : null));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, photos.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null || selectedPhotoIndex === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (diff > 45) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length);
    } else if (diff < -45) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length);
    }
    setTouchStart(null);
  };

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

        {/* Title */}
        <div className="text-center relative z-10 mb-6 flex flex-col items-center">
          <KbachPhkaChan size={34} className="mb-2" />
          <span className="text-[11px] uppercase tracking-widest text-primary-600 font-semibold flex items-center justify-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Memories & Moments</span>
          </span>
          <h2 className="font-moul text-xl sm:text-3xl text-primary-900 mt-1 leading-[1.6]">
            កម្រងរូបភាពអនុស្សាវរីយ៍
          </h2>
          <KhmerDivider className="my-3.5" />
        </div>

        {/* Clean Uncropped Masonry Album Grid (Auto-loaded from public/full_image) */}
        <div className="relative z-10 columns-2 sm:columns-3 gap-3 sm:gap-4">
          {photos.map((photo, index) => (
            <div
              key={photo.url}
              onClick={() => openLightbox(index)}
              className="group relative mb-3 sm:mb-4 break-inside-avoid rounded-2xl overflow-hidden border border-primary-200/80 shadow-md cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 bg-primary-50"
            >
              <img
                src={photo.url}
                alt={photo.captionKhmer}
                className="w-full h-auto block object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />

              {/* Hover overlay with zoom icon & Khmer caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 text-center">
                <div className="w-8 h-8 rounded-full bg-white/95 text-primary-800 flex items-center justify-center mx-auto mb-1.5 shadow-sm">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <p className="text-white text-xs font-kantumruy font-medium leading-[1.7]">
                  {photo.captionKhmer}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal with Mobile Touch Swipe & Keyboard Navigation */}
      {selectedPhotoIndex !== null && (
        <div
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300 animate-fadeIn select-none"
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            aria-label="Close photo preview"
            className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/20 text-white hover:bg-white/40 transition-all cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous button */}
          <button
            onClick={prevPhoto}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/20 text-white hover:bg-white/40 transition-all cursor-pointer active:scale-90"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next button */}
          <button
            onClick={nextPhoto}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/20 text-white hover:bg-white/40 transition-all cursor-pointer active:scale-90"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Photo Frame Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full max-h-[88vh] flex flex-col items-center"
          >
            <div className="relative rounded-2xl overflow-hidden border-2 border-pink-200/70 shadow-2xl bg-stone-900">
              <img
                src={photos[selectedPhotoIndex].url}
                alt={photos[selectedPhotoIndex].captionKhmer}
                className="w-full max-h-[72vh] object-contain rounded-2xl"
              />
            </div>

            {/* Caption */}
            <div className="mt-4 text-center px-4">
              <p className="font-moul text-gold-300 text-base sm:text-lg">
                {photos[selectedPhotoIndex].captionKhmer}
              </p>
              <p className="text-xs text-white/75 font-light italic mt-0.5">
                {photos[selectedPhotoIndex].captionEn}
              </p>
              <span className="text-[11px] text-pink-100 font-mono mt-1.5 inline-block px-3 py-0.5 rounded-full bg-white/15 border border-pink-200/40">
                {selectedPhotoIndex + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
export default GallerySection;
