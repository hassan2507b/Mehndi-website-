import { ChevronRight } from 'lucide-react';
import { services } from '../../data/services.js';
import Reveal from '../ui/Reveal.jsx';
import SmartImage from '../ui/SmartImage.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

const badgeStyles = {
  dark: 'bg-primary text-secondary-fixed',
  light: 'bg-surface-container-lowest/90 backdrop-blur-md text-primary',
  gold: 'bg-secondary-container text-on-secondary-container',
};

function ServiceCard({ s, onChoose }) {
  return (
    <article
      className={`h-full bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex border border-outline-variant/30 group ${
        s.wide ? 'flex-col sm:flex-row' : 'flex-col'
      }`}
    >
      <div className={`overflow-hidden relative shrink-0 ${s.wide ? 'h-60 sm:h-auto sm:w-1/2' : 'h-60'}`}>
        <SmartImage
          src={s.image}
          alt={s.alt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div
          className={`absolute top-4 left-4 text-label-sm font-label-sm uppercase tracking-wider px-3 py-1 rounded-full shadow-md font-semibold ${badgeStyles[s.badgeStyle]}`}
        >
          {s.badge}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">{s.duration}</span>
            <span className="font-label-lg text-label-lg font-bold text-primary whitespace-nowrap">{s.price}</span>
          </div>
          <h3 className="font-headline-sm text-headline-sm text-primary mb-3 font-serif">{s.title}</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{s.description}</p>
        </div>
        <div className="pt-5 mt-5 border-t border-surface-container-high flex items-center justify-between gap-3">
          <span className="font-label-sm text-label-sm text-outline">{s.note}</span>
          <a
            href="#consultation-booking"
            onClick={() => onChoose(s.serviceId)}
            className="font-label-md text-label-md text-primary font-bold hover:text-secondary transition-colors inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>{s.cta}</span>
            <ChevronRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Services({ onChoose }) {
  return (
    <section id="services-packages" className="py-space-xl lg:py-24 bg-surface-container-low">
      <div className="container-x">
        <div className="mb-16">
          <SectionHeading eyebrow="Bespoke Offerings" title="Tailored Mehndi for Every Sacred Milestone">
            From opulent royal bridal ceremonies to joyful festive celebrations, each experience is tailored with
            luxury formulations and timeless artistry.
          </SectionHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 90} className={s.wide ? 'md:col-span-2 lg:col-span-2' : ''}>
              <ServiceCard s={s} onChoose={onChoose} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
