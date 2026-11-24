import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClass = 'aspect-video',
  className = '',
  imgClassName = '',
  fallbackTitle = 'TechLearn 360',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#0B162C] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B162C] via-[#132342] to-[#1D4ED8]/60 p-6 text-center text-white">
          <Layers className="h-9 w-9 text-[#22D3EE]" aria-hidden="true" />
          <p className="font-display text-sm font-semibold tracking-tight">{fallbackTitle}</p>
        </div>
      )}
    </div>
  );
}
