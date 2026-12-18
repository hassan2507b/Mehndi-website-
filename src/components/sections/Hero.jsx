import { CalendarDays, ArrowRight, Flower2, Award, PlaneTakeoff, Sparkles } from 'lucide-react';
import images from '../../data/images.js';
import SmartImage from '../ui/SmartImage.jsx';

const trust = [
  { icon: Flower2, title: '100% Rajasthani Pure', text: 'Triple-sifted organic certified henna leaf' },
  { icon: Award, title: '12+ Years Haute Artistry', text: 'Over 1,200 couture brides adorned globally' },
  { icon: PlaneTakeoff, title: 'Global Destinations', text: 'London, Lake Como, Dubai, Paris & Beyond' },
];

const delay = (ms) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-primary text-surface-container-lowest">
      <div className="absolute inset-0 z-0">
        <SmartImage
          src={images.hero}
          alt=""
          loading="eager"
          fetchpriority="high"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-[1500ms] ease-out hover:scale-100 opacity-45"
          fallbackClassName="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary-container/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin pt-40 pb-20 md:pt-52 md:pb-28 flex flex-col justify-center min-h-[92vh]">
        <div className="max-w-3xl flex flex-col items-start gap-space-md">
          <div style={delay(0)} className="animate-fade-up inline-flex items-center gap-space-xs px-4 py-1.5 rounded-full bg-surface-container-lowest/10 backdrop-blur-md border border-secondary/40 shadow-sm">
            <Sparkles size={16} className="text-secondary-fixed" aria-hidden="true" />
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed font-semibold">
              Bespoke Bridal &amp; Haute Henna Artistry
            </span>
          </div>

          <h1 style={delay(120)} className="animate-fade-up font-serif text-display-hero-mobile md:text-display-hero text-surface-container-lowest font-medium leading-tight">
            Where Art Meets{' '}
            <span className="italic font-normal text-secondary-fixed">Sacred Tradition</span>
          </h1>

          <p style={delay(240)} className="animate-fade-up font-body-lg text-body-md md:text-body-lg text-surface-variant max-w-2xl font-light leading-relaxed">
            Adorning brides worldwide with hand-crafted organic henna, intricate heirloom storytelling, and
            timeless South Asian heritage for your most memorable celebration.
          </p>

          <div style={delay(360)} className="animate-fade-up flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md pt-space-sm w-full sm:w-auto">
            <a
              href="#consultation-booking"
              className="btn h-12 px-8 bg-secondary-fixed text-primary shadow-lg shadow-black/30 hover:bg-secondary-fixed-dim"
            >
              <span>Book Your Bridal Consultation</span>
              <CalendarDays size={18} aria-hidden="true" />
            </a>
            <a
              href="#bridal-portfolio"
              className="btn h-12 px-8 bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-surface-container-lowest border border-secondary/40 backdrop-blur-sm font-bold"
            >
              <span>Explore Portfolio</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div style={delay(480)} className="animate-fade-up mt-16 pt-8 border-t border-surface-container-lowest/15 grid grid-cols-1 md:grid-cols-3 gap-space-md text-surface-container-low">
          {trust.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-space-sm">
              <div className="w-10 h-10 rounded-full bg-surface-container-lowest/10 flex items-center justify-center text-secondary-fixed shrink-0">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <h4 className="font-label-md text-label-md uppercase tracking-wider text-surface-container-lowest font-semibold">{title}</h4>
                <p className="font-body-sm text-body-sm text-surface-variant">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
