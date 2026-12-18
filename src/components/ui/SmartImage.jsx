import { useState } from 'react';
import { Flower2 } from 'lucide-react';

// <img> with lazy loading and a graceful fallback, so an expired/blocked photo
// never leaves a broken-image icon or collapses the layout.
export default function SmartImage({ src, alt, className = '', fallbackClassName, ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-primary-container to-primary text-secondary-fixed/60 ${
          fallbackClassName ?? className
        }`}
      >
        <Flower2 className="w-1/4 max-w-12 min-w-5 h-auto" strokeWidth={1.25} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
