import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/9]',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={[
        'overflow-hidden rounded-sm border border-zinc-800/80 bg-[#111113]',
        aspectClass,
        className,
      ].join(' ')}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-zinc-500"
        >
          <ImageOff size={20} strokeWidth={1.5} aria-hidden="true" />
          <span className="font-mono text-[11px]">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
