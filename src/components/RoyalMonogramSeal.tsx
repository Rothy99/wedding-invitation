import React from 'react';

interface RoyalMonogramSealProps {
  /** Monogram alt label */
  monogram?: string;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Color variant: 'dark' for light cards, 'pink' for vibrant rose-pink over photos, 'light' for dark pink velvet surfaces */
  variant?: 'dark' | 'pink' | 'light';
  /** Extra class names */
  className?: string;
  /** Whether the emblem is opening / dissolving (for EnvelopeCover) */
  isOpen?: boolean;
  /** Kept for backwards compatibility */
  pulse?: boolean;
}

export const RoyalMonogramSeal: React.FC<RoyalMonogramSealProps> = ({
  monogram = 'ចំរើន ពេជ្រសុម៉ាលី',
  size = 'md',
  variant = 'dark',
  className = '',
  isOpen = false,
}) => {
  const sizeClass = {
    sm: 'w-32 sm:w-40',
    md: 'w-40 sm:w-48',
    lg: 'w-44 sm:w-52',
    xl: 'w-52 sm:w-64',
  }[size];

  const src =
    variant === 'pink'
      ? '/couple_logo_pink.png'
      : variant === 'light'
        ? '/couple_logo_light.png'
        : '/couple_logo.png';

  const shadowClass =
    variant === 'pink'
      ? 'drop-shadow-[0_0_8px_rgba(255,245,250,0.85)] drop-shadow-[0_2px_10px_rgba(131,24,67,0.45)]'
      : variant === 'light'
        ? 'drop-shadow-[0_2px_10px_rgba(40,6,22,0.75)]'
        : 'drop-shadow-[0_2px_6px_rgba(131,24,67,0.16)]';

  return (
    <div
      className={`relative inline-flex items-center justify-center bg-transparent select-none transition-all duration-1000 ease-out ${
        isOpen ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
      } ${className}`}
    >
      <img
        src={src}
        alt={monogram}
        loading="eager"
        decoding="async"
        className={`${sizeClass} h-auto object-contain bg-transparent pointer-events-none ${shadowClass}`}
      />
    </div>
  );
};

export default RoyalMonogramSeal;
