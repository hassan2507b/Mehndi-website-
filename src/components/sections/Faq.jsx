import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../../data/faq.js';
import { whatsappLink } from '../../data/site.js';
import Reveal from '../ui/Reveal.jsx';

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-space-xl lg:py-24 bg-surface">
      <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4 flex flex-col gap-space-md">
          <span className="eyebrow">Good to Know</span>
          <h2 className="heading-section">Frequently Asked Questions</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Can&rsquo;t find what you&rsquo;re looking for? Our concierge is happy to help.
          </p>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn h-12 px-6 w-fit border border-secondary/50 text-primary hover:bg-secondary-fixed/30"
          >
            Ask on WhatsApp
          </a>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-8">
          <div className="divide-y divide-outline-variant/40 border-y border-outline-variant/40">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="w-full flex items-center justify-between gap-4 py-5 text-left font-serif text-[19px] text-primary hover:text-secondary transition-colors"
                    >
                      <span>{f.q}</span>
                      <ChevronDown
                        size={20}
                        aria-hidden="true"
                        className={`shrink-0 text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 pr-8 font-body-md text-body-md text-on-surface-variant leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
