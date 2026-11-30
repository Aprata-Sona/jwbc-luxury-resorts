import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'JWBC Sanctuary',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE3D5] via-[#DFD5C3] to-[#CEC1AC] text-[#4E463C] p-6 text-center ${className}`}
      >
        <Mountain className="w-8 h-8 stroke-[1.25] mb-3 text-[#8C653E]" aria-hidden="true" />
        <span className="font-serif text-lg tracking-wide text-[#2A2620]">{fallbackTitle}</span>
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
