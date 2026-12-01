import { useState } from 'react';
import { Microscope } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-6 text-center ${className}`}
      >
        <Microscope className="w-8 h-8 text-slate-400 mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700">{fallbackTitle}</span>
        <span className="text-xs text-slate-500 mt-1">K.T.M. Support Equipment Visual</span>
      </div>
    );
  }

  return (
    <img
      src={resolveAssetUrl(src)}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
