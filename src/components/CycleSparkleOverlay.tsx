import React, { useEffect, useState } from 'react';

interface CycleSparkleOverlayProps {
  isActive: boolean;
}

/**
 * Feather-light 60fps rose-gold shimmer veil during door unveiling
 * (Pure GPU opacity + transform with zero heavy blur filters)
 */
export const CycleSparkleOverlay: React.FC<CycleSparkleOverlayProps> = ({ isActive }) => {
  const [stage, setStage] = useState<'idle' | 'blooming' | 'fading' | 'done'>('idle');

  useEffect(() => {
    if (!isActive) {
      setStage('idle');
      return;
    }

    setStage('blooming');

    const fadeTimer = setTimeout(() => {
      setStage('fading');
    }, 180);

    const doneTimer = setTimeout(() => {
      setStage('done');
    }, 1100);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [isActive]);

  if (stage === 'idle' || stage === 'done') {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center overflow-hidden select-none"
      aria-hidden="true"
    >
      <div
        className={`w-72 h-72 sm:w-96 sm:h-96 rounded-full transition-[transform,opacity] duration-[900ms] ease-out ${
          stage === 'fading' ? 'scale-[2.4] opacity-0' : 'scale-90 opacity-75'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(255,245,250,0.75) 0%, rgba(244,114,182,0.28) 45%, transparent 72%)',
          willChange: 'transform, opacity',
        }}
      />
    </div>
  );
};

export default CycleSparkleOverlay;
