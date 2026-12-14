import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  showPlaceholderLabel?: boolean;
  placeholderLabel?: string;
}

export function MediaFrame({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  showPlaceholderLabel = false,
  placeholderLabel = 'Placeholder photo',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F7F4F1] ${aspectClassName} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F5F1EE] p-4 text-center text-[#6C676B]">
          <ImageIcon className="h-6 w-6 opacity-60" aria-hidden="true" />
          <span className="text-xs font-normal">{alt}</span>
        </div>
      )}

      {showPlaceholderLabel && (
        <span className="pointer-events-none absolute bottom-2 left-2.5 bg-white/90 px-2 py-0.5 text-[11px] font-normal tracking-wide text-[#6C676B]">
          {placeholderLabel}
        </span>
      )}
    </div>
  );
}
