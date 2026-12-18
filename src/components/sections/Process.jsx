import { processSteps } from '../../data/process.js';
import Reveal from '../ui/Reveal.jsx';
import SectionHeading from '../ui/SectionHeading.jsx';

export default function Process() {
  return (
    <section id="process" className="py-space-xl lg:py-24 bg-primary text-surface-container-lowest relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-secondary/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-primary-container/60 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <div className="mb-16">
          <SectionHeading eyebrow="The Bridal Journey" title="From First Hello to Deep Mahogany" light>
            Four unhurried steps, guided by our private concierge from your first message to the final stain.
          </SectionHeading>
        </div>

        <div role="list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div role="listitem" className="h-full rounded-xl border border-secondary/25 bg-surface-container-lowest/5 backdrop-blur-sm p-6 hover:bg-surface-container-lowest/10 transition-colors">
                <span className="font-serif italic text-[44px] leading-none text-secondary-fixed block mb-4">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif font-headline-sm text-headline-sm mb-2">{s.title}</h3>
                <p className="font-body-sm text-body-sm text-surface-variant leading-relaxed">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
