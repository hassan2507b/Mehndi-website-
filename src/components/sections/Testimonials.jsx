import { Star, BadgeCheck } from 'lucide-react';
import { testimonials } from '../../data/testimonials.js';
import Reveal from '../ui/Reveal.jsx';
import SmartImage from '../ui/SmartImage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Testimonials() {
  return (
    <section id="client-love" className="py-space-xl lg:py-24 bg-surface-container-low">
      <div className="container-x">
        <div className="mb-16">
          <SectionHeading eyebrow="Sacred Blessings" title="Love Letters from Our Brides">
            Honored to have been a part of cherished bridal beginnings across continents.
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="h-full bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="flex items-center gap-1 text-secondary-container mb-4" role="img" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, n) => (
                      <Star key={n} size={20} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="font-body-md text-body-md text-on-surface-variant leading-relaxed italic mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-space-sm pt-4 border-t border-surface-container-high">
                  <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-surface-container-high">
                    <SmartImage src={t.image} alt={t.alt} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-label-lg text-label-lg text-primary font-bold">{t.name}</span>
                      <BadgeCheck size={16} className="text-secondary" aria-label="Verified" />
                    </div>
                    <p className="font-body-sm text-body-sm text-outline">{t.place}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
