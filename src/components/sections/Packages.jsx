import { CheckCircle2, Minus } from 'lucide-react';
import { packages } from '../../data/packages.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Packages({ onChoose }) {
  return (
    <section id="packages" className="py-space-xl lg:py-28 bg-surface">
      <div className="container-x">
        <div className="mb-16">
          <SectionHeading eyebrow="Curated Investments" title="Bridal Collections & Ceremonial Packages">
            Transparent investments designed for intimacy, royal grandeur, and multi-day destination weddings.
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={i * 100} className="h-full">
              <article
                className={`h-full rounded-2xl p-8 flex flex-col justify-between relative ${
                  p.featured
                    ? 'bg-surface-container-lowest border-2 border-secondary shadow-2xl lg:-translate-y-4'
                    : 'bg-surface-container-low border border-outline-variant/40 shadow-sm'
                }`}
              >
                {p.ribbon && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-secondary-fixed font-label-sm text-label-sm uppercase tracking-widest px-4 py-1 rounded-full font-bold shadow-md whitespace-nowrap">
                    {p.ribbon}
                  </div>
                )}
                <div>
                  <div
                    className={`inline-block px-3 py-1 text-primary font-label-sm text-label-sm uppercase tracking-widest rounded-full font-semibold mb-4 ${
                      p.featured ? 'bg-secondary-fixed/40 mt-2' : 'bg-surface-container-highest'
                    }`}
                  >
                    {p.badge}
                  </div>
                  <h3 className={`font-serif text-primary mb-2 leading-snug ${p.featured ? 'text-[28px]' : 'text-[26px]'}`}>{p.name}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">{p.description}</p>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mb-6 pb-6 border-b border-outline-variant/30">
                    <span className={`font-serif text-primary font-bold leading-tight ${p.featured ? 'text-[40px]' : 'text-[36px]'}`}>{p.price}</span>
                    <span className="font-body-sm text-body-sm text-outline">{p.per}</span>
                  </div>
                  <ul className="flex flex-col gap-3 font-body-sm text-body-sm text-on-surface mb-8">
                    {p.features.map((f) => (
                      <li key={f.text} className={`flex items-start gap-2 ${f.included === false ? 'text-outline' : ''}`}>
                        {f.included === false ? (
                          <Minus size={18} className="shrink-0 mt-0.5" aria-label="Not included" />
                        ) : (
                          <CheckCircle2 size={18} className="text-secondary shrink-0 mt-0.5" aria-label="Included" />
                        )}
                        <span className={f.strong ? 'font-semibold' : ''}>{f.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href="#consultation-booking"
                  onClick={() => onChoose(p.serviceId)}
                  className={`btn w-full h-12 ${
                    p.featured
                      ? 'bg-primary text-on-primary shadow-lg hover:bg-primary-container'
                      : 'bg-surface-container-lowest text-primary border border-secondary/50 hover:bg-secondary-fixed/30'
                  }`}
                >
                  {p.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
