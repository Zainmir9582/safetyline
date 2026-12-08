import React, { useState, useEffect } from 'react';
import { Sparkles, ImageOff } from 'lucide-react';

const loadedImageCache = new Set<string>();

interface SmoothImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  containerClassName?: string;
  className?: string;
  fallbackText?: string;
  priority?: boolean;
}

const SmoothImage: React.FC<SmoothImageProps> = ({
  src,
  alt,
  containerClassName = '',
  className = '',
  fallbackText = 'Safety Line Technical Apparel',
  priority = false,
  ...rest
}) => {
  const isAlreadyCached = loadedImageCache.has(src);
  const [loaded, setLoaded] = useState(isAlreadyCached);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!src) {
      setError(true);
      return;
    }

    if (loadedImageCache.has(src)) {
      setLoaded(true);
      setError(false);
      return;
    }

    setLoaded(false);
    setError(false);

    const img = new Image();
    img.src = src;
    img.referrerPolicy = 'no-referrer';
    if (img.complete && img.naturalWidth > 0) {
      loadedImageCache.add(src);
      setLoaded(true);
      return;
    }

    img.onload = () => {
      loadedImageCache.add(src);
      setLoaded(true);
    };
    img.onerror = () => {
      setError(true);
    };

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {!loaded && !error && (
        <div className="absolute inset-0 z-0 bg-[#F1F5F4] flex items-center justify-center animate-pulse pointer-events-none">
          <div className="w-full h-full bg-gradient-to-r from-[#F1F5F4] via-[#E2ECE9] to-[#F1F5F4] bg-[length:200%_100%] animate-[shimmer_1.6s_infinite]" />
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <Sparkles className="w-5 h-5 text-[#0B3D3B]" />
          </div>
        </div>
      )}

      {error ? (
        <div className="w-full h-full min-h-[160px] bg-[#F8FAFB] flex flex-col items-center justify-center p-4 text-center border border-slate-200/60 rounded-xl space-y-2">
          <div className="w-10 h-10 rounded-full bg-[#D9F0EC] flex items-center justify-center text-[#0B3D3B]">
            <ImageOff className="w-5 h-5 opacity-70" />
          </div>
          <span className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider">
            {fallbackText}
          </span>
          <span className="text-[10px] text-slate-400 font-sans">Image Spec Preview</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => {
            loadedImageCache.add(src);
            setLoaded(true);
          }}
          onError={() => setError(true)}
          className={`transition-all duration-500 ease-out will-change-transform ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'
          } ${className}`}
          {...rest}
        />
      )}
    </div>
  );
};

export default React.memo(SmoothImage);
