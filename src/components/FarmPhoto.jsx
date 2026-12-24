import { useState } from 'react';

export function FarmPhoto({
  src,
  alt,
  width,
  height,
  aspectRatio,
  priority = false,
  fallbackLabel,
}) {
  const [status, setStatus] = useState('loading');

  return (
    <div
      className="farm-photo-frame"
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {status === 'loading' && (
        <div className="farm-photo-state" role="status" aria-live="polite">
          <span className="farm-photo-state-label">Memuat foto kandang...</span>
        </div>
      )}

      {status === 'error' ? (
        <div className="farm-photo-state" role="img" aria-label={alt}>
          <img
            src="/nmk-logo.png"
            alt=""
            width={110}
            height={70}
            className="logo-mark"
          />
          <span className="farm-photo-state-label">
            {fallbackLabel || alt}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`farm-photo-img ${status === 'loaded' ? 'is-loaded' : 'is-loading'}`}
        />
      )}
    </div>
  );
}
