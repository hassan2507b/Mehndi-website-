import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import useLockBodyScroll from '../../hooks/useLockBodyScroll.js';
import SmartImage from '../ui/SmartImage.jsx';

export default function Lightbox({ items, index, onClose, onChange }) {
  const closeRef = useRef(null);
  const item = items[index];
  useLockBodyScroll(true);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, items.length, onChange, onClose]);

  const btn =
    'w-11 h-11 rounded-full bg-surface-container-lowest/10 hover:bg-surface-container-lowest/25 text-surface-container-lowest border border-surface-container-lowest/20 flex items-center justify-center transition-colors';

  return (
    <div
      className="fixed inset-0 z-[80] bg-primary/[0.97] backdrop-blur-sm flex flex-col animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} \u2013 ${item.label}`}
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-margin-mobile md:px-margin-tablet h-16 shrink-0">
        <span className="font-label-md text-label-md tracking-widest text-secondary-fixed">
          {index + 1} / {items.length}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery" className={btn}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 min-h-0 flex items-center justify-center gap-3 px-3 md:px-8" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => onChange((index - 1 + items.length) % items.length)}
          aria-label="Previous photo"
          className={`${btn} shrink-0 hidden sm:flex`}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>

        <figure key={item.id} className="h-full max-w-3xl flex flex-col items-center justify-center gap-4 animate-zoom-in">
          <SmartImage
            src={item.image}
            alt={item.alt}
            loading="eager"
            className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
            fallbackClassName="h-[50vh] w-[min(80vw,28rem)] rounded-xl"
          />
          <figcaption className="text-center text-surface-container-lowest">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">{item.label}</span>
            <h3 className="font-serif font-headline-sm text-headline-sm">{item.title}</h3>
            <p className="font-body-sm text-body-sm text-surface-variant">{item.detail}</p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onChange((index + 1) % items.length)}
          aria-label="Next photo"
          className={`${btn} shrink-0 hidden sm:flex`}
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      {/* prev / next for small screens */}
      <div className="sm:hidden flex items-center justify-center gap-6 py-4 shrink-0" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={() => onChange((index - 1 + items.length) % items.length)} aria-label="Previous photo" className={btn}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => onChange((index + 1) % items.length)} aria-label="Next photo" className={btn}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
