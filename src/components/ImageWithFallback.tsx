import { ImageIcon } from 'lucide-react';
import { useState } from 'react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  placeholderLabel?: string;
  className?: string;
  aspectClass?: string;
  fit?: 'contain' | 'cover';
  priority?: boolean;
  darkSurface?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  width = 1000,
  height = 1000,
  placeholderLabel,
  className = '',
  aspectClass = 'aspect-square',
  fit = 'contain',
  priority = false,
  darkSurface = false,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  const showPlaceholder = !src || hasError;

  if (showPlaceholder) {
    return (
      <div
        className={`${aspectClass} w-full flex flex-col items-center justify-center p-6 text-center border ${
          darkSurface
            ? 'bg-[#1A1A1A] border-[#D4AF37]/30 text-[#FAF7F0]/80'
            : 'bg-[#F2ECE0] border-[#D4AF37]/40 text-[#111111]/75'
        } ${className}`}
        role="img"
        aria-label={placeholderLabel || alt}
      >
        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center mb-3 border ${
            darkSurface ? 'border-[#D4AF37]/40 bg-[#111111]' : 'border-[#D4AF37]/50 bg-[#FAF7F0]'
          }`}
        >
          <ImageIcon className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
        </div>
        <p className="text-xs font-semibold tracking-wide text-[#B59024] mb-1">
          Photo Placeholder
        </p>
        <p className="text-xs leading-relaxed max-w-[26ch]">
          {placeholderLabel || alt}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`${aspectClass} w-full overflow-hidden ${
        darkSurface ? 'bg-[#1A1A1A]' : 'bg-[#F2ECE0]'
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full ${
          fit === 'contain' ? 'object-contain' : 'object-cover'
        } transition-transform duration-300 ease-out group-hover:scale-[1.02]`}
      />
    </div>
  );
}
