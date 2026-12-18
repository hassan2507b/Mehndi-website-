import { useCallback, useMemo, useRef, useState } from 'react';
import { Expand } from 'lucide-react';
import { portfolio, portfolioFilters } from '../../data/portfolio.js';
import Reveal from '../ui/Reveal.jsx';
import SmartImage from '../ui/SmartImage.jsx';
import Lightbox from './Lightbox.jsx';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);
  const lastTrigger = useRef(null);

  const items = useMemo(
    () => (filter === 'all' ? portfolio : portfolio.filter((p) => p.category === filter)),
    [filter]
  );

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus();
  }, []);

  return (
    <section id="bridal-portfolio" className="py-space-xl lg:py-28 bg-surface">
      <div className="container-x">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-space-md">
          <div>
            <span className="eyebrow block mb-2">Visual Tapestry</span>
            <h2 className="heading-section">Curated Masterpieces from Our Brides</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter portfolio">
            {portfolioFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full font-label-md text-label-md font-semibold transition-all ${
                  filter === f.id
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-secondary-fixed/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {items.length} {items.length === 1 ? 'work' : 'works'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p, i) => (
            <button
              key={`${filter}-${p.id}`}
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpenIndex(i);
              }}
              style={{ animationDelay: `${i * 70}ms` }}
              aria-label={`Open photo: ${p.title}, ${p.label}`}
              className="animate-fade-up group relative rounded-xl overflow-hidden aspect-[3/4] bg-surface-container-high shadow-md text-left cursor-zoom-in"
            >
              <SmartImage
                src={p.image}
                alt={p.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-surface-container-lowest/85 text-primary flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <Expand size={16} aria-hidden="true" />
              </span>
              {/* caption: always visible on touch screens, on hover for desktop */}
              <span className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-100 md:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-surface-container-lowest">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">{p.label}</span>
                <span className="font-serif font-headline-sm text-headline-sm">{p.title}</span>
                <span className="font-body-sm text-body-sm text-surface-variant mt-1">{p.detail}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox items={items} index={openIndex} onClose={close} onChange={setOpenIndex} />
      )}
    </section>
  );
}
