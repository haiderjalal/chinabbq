'use client';

import { useState } from 'react';

// Serves AVIF, then WebP, then JPEG. Lazy-loaded by default; pass `priority` for the
// image above the fold. The image fades in once loaded, so the card shows a placeholder first.
export default function Picture({
  src,
  alt,
  sizes = '100vw',
  priority = false,
  className = 'h-full w-full bg-smoke-200',
  imgClassName = '',
}) {
  const base = src.replace(/\.jpg$/, '');
  const [loaded, setLoaded] = useState(false);

  return (
    <picture className={`block ${className}`}>
      <source type="image/avif" srcSet={`${base}.avif`} sizes={sizes} />
      <source type="image/webp" srcSet={`${base}.webp`} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        // An image that finished before hydration never fires onLoad, so check it on mount too.
        ref={(el) => {
          if (el?.complete && el.naturalWidth > 0) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
    </picture>
  );
}
