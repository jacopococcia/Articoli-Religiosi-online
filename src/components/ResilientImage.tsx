import { useEffect, useState } from 'react';
import { resolveAssetUrl } from '../lib/basePath';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  useEffect(() => {
    setHasError(false);
  }, [resolvedSrc]);

  return (
    <div className={`relative overflow-hidden bg-[#f1ede4] ${aspectClassName}`}>
      {!hasError ? (
        <img
          src={resolvedSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-[#f1ede4] px-6 text-center text-[#5c5952]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="mb-3 h-7 w-7 text-[#b08d3c]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 3v18M6 9h12" strokeLinecap="round" />
          </svg>
          <span className="font-editorial text-base text-[#292929]">{alt}</span>
        </div>
      )}
    </div>
  );
}
