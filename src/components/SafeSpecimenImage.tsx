import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeSpecimenImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeSpecimenImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel = 'Plant specimen',
}: SafeSpecimenImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#e6efe9] flex flex-col items-center justify-center p-6 text-center text-[#1f5b3f]"
      >
        <Leaf className="w-8 h-8 mb-2 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium text-[#4b5d52]">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
