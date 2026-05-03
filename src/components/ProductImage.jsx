import { useState } from 'react';

export default function ProductImage({
  src,
  alt,
  className = '',
  eager = false,
  ratioClass = 'ratio-square',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`product-shot product-shot--fallback ${ratioClass} ${className}`.trim()} role="img" aria-label={alt}>
        <span className="product-shot__letter" aria-hidden>
          {(alt || '?').slice(0, 1)}
        </span>
      </div>
    );
  }

  return (
    <div className={`product-shot ${ratioClass} ${className}`.trim()}>
      <img
        src={src}
        alt={alt}
        className="product-shot__img"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 400px"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
