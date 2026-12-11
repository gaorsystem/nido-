import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { Swatch } from '../data/catalog';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  activeSwatch?: Swatch;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
  activeSwatch,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E9E7E2] text-[#686660] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-5 h-5 mb-2 opacity-50" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="text-xs font-medium tracking-wide text-[#161614]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  const filterValue = activeSwatch?.filterCss || 'none';
  const showTint = Boolean(
    activeSwatch?.tintOverlay && activeSwatch.filterCss !== 'none'
  );

  return (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        style={{ filter: filterValue }}
        className={`${className} transition-[transform,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]`}
      />

      {showTint && activeSwatch && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            backgroundColor: activeSwatch.tintOverlay,
            opacity: activeSwatch.tintOpacity ?? 0.35,
            mixBlendMode: activeSwatch.blendMode ?? 'color',
            WebkitMaskImage:
              'radial-gradient(ellipse 76% 68% at 50% 58%, black 42%, transparent 90%)',
            maskImage:
              'radial-gradient(ellipse 76% 68% at 50% 58%, black 42%, transparent 90%)',
          }}
        />
      )}
    </div>
  );
}
