import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({ src, alt, className = '', loading = 'lazy' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#111D10] via-[#1B2F19] to-[#2F6B26] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-10 h-10 text-[#A3E635] mb-3 opacity-90" strokeWidth={1.5} />
        <p className="text-sm font-medium text-neutral-100 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
