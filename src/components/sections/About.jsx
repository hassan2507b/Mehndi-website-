import { Flower, ShieldCheck, PenTool, Globe, FlaskConical, ArrowRight } from 'lucide-react';
import images from '../../data/images.js';
import Reveal from '../ui/Reveal.jsx';
import SmartImage from '../ui/SmartImage.jsx';

const features = [
  { icon: ShieldCheck, title: '100% Chemical-Free', text: 'Pure, natural ingredients yielding rich mahogany tones without toxic chemicals.' },
  { icon: PenTool, title: 'Custom Motif Sketches', text: 'Pre-wedding storyboard sessions to incorporate your unique love story.' },
  { icon: Globe, title: 'Global On-Location Travel', text: 'Full travel kit and bridal concierges across Europe, Middle East, and the Americas.' },
  { icon: FlaskConical, title: 'Scientifically Maturing Stain', text: 'Proprietary post-care organic sealant balm for optimal 48-hour color peak.' },
];

export default function About() {
  return (
    <section id="about" className="py-space-xl lg:py-28 bg-surface">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl p-2 bg-gradient-to-tr from-secondary/30 via-outline-variant/30 to-secondary-container/20">
              <div className="rounded-xl overflow-hidden aspect-[4/5] relative bg-surface-container-high">
                <SmartImage
                  src={images.artist}
                  alt="Master artisan Zareen Khan applying bridal henna"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              </div>
            </div>

            <div className="absolute -bottom-6 right-2 md:bottom-8 md:-right-6 bg-surface-container-lowest border border-secondary/30 shadow-xl rounded-xl p-space-md max-w-xs backdrop-blur-md">
              <div className="flex items-center gap-space-sm">
                <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0 font-headline-sm text-headline-sm">
                  ZK
                </div>
                <div>
                  <p className="font-label-md text-label-md uppercase tracking-wider text-secondary font-bold">Master Artisan</p>
                  <p className="font-serif text-[18px] text-primary leading-snug">Zareen Khan</p>
                  <p className="font-body-sm text-body-sm text-outline">1,200+ Couture Brides Blessed</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6 flex flex-col gap-space-md mt-6 lg:mt-0">
            <div className="inline-flex items-center gap-space-xs text-secondary font-label-md text-label-md uppercase tracking-widest">
              <Flower size={16} aria-hidden="true" />
              <span>The Atelier &amp; Philosophy</span>
            </div>
            <h2 className="heading-section">Crafting Living Poetry in Henna</h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Founded by premier bridal artist Zareen Khan, our atelier views mehndi not merely as an adornment,
              but as an ancient talisman and sacred bridal ritual. Each cone is meticulously fresh-batched in our
              Mayfair salon using triple-sifted Rajasthani Sojat leaf, high-altitude Bulgarian lavender, and
              therapeutic-grade eucalyptus oils.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Our signature style seamlessly marries mughal architectural symmetry, jaali lattice precision, and
              bespoke narrative elements: your romance timeline, wedding skylines, hidden initials, and ancestral
              motifs woven directly into an indelible mahogany stain.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-xs">
              {features.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-space-sm">
                  <Icon size={22} className="text-secondary mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h4 className="font-label-lg text-label-lg text-primary font-semibold">{title}</h4>
                    <p className="font-body-sm text-body-sm text-outline">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-space-md flex flex-wrap gap-4 items-center justify-between border-t border-surface-container-high">
              <div>
                <span className="font-serif text-[26px] italic text-primary block tracking-wide">Zareen Khan</span>
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">Founder &amp; Principal Artist</span>
              </div>
              <a
                href="#bridal-portfolio"
                className="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary font-semibold hover:text-secondary transition-colors"
              >
                <span>Read Our Heritage</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
