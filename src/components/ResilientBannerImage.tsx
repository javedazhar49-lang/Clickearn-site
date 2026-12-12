import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ResilientBannerImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientBannerImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientBannerImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1418] via-[#13242B] to-[#0F5132]/40 text-white p-8 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-10 h-10 text-emerald-400/80 mb-3" aria-hidden="true" />
        <p className="font-serif text-lg tracking-tight text-white/90 text-center">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
