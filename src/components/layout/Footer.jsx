import { BadgeCheck } from 'lucide-react';
import site from '../../data/site.js';
import { portfolio } from '../../data/portfolio.js';
import SmartImage from '../ui/SmartImage.jsx';

const links = [
  { label: 'Our Philosophy', href: '#about' },
  { label: 'Curated Couture Gallery', href: '#bridal-portfolio' },
  { label: 'Bridal Suites & Guest Lounges', href: '#services-packages' },
  { label: 'Testimonials & Press', href: '#client-love' },
];

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low text-on-surface-variant pt-space-xl pb-space-lg border-t border-outline-variant/30">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-xl pb-space-xl">
          <div className="flex flex-col gap-space-sm">
            <span className="font-headline-sm text-headline-sm text-primary">{site.shortName}</span>
            <p className="font-body-sm text-body-sm leading-relaxed">
              Curating ceremonial heritage and contemporary haute bridal henna for the discerning bride across
              London, Dubai, Paris, and bespoke global destinations.
            </p>
            <div className="flex items-center gap-space-sm pt-space-xs">
              <BadgeCheck size={20} className="text-secondary" aria-hidden="true" />
              <span className="font-label-sm text-label-sm text-primary uppercase font-semibold tracking-wider">
                100% Organic Henna Pure Batch
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase tracking-wider text-primary font-semibold">The Atelier</span>
            <div className="flex flex-col gap-space-xs font-body-sm text-body-sm">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="hover:text-primary transition-colors w-fit">
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase tracking-wider text-primary font-semibold">
              Concierge &amp; Private Salon
            </span>
            <div className="flex flex-col gap-space-xs font-body-sm text-body-sm">
              <p>Private Suites: Mayfair &amp; South Kensington</p>
              <p>
                Email:{' '}
                <a href={`mailto:${site.email}`} className="hover:text-primary transition-colors">
                  {site.email}
                </a>
              </p>
              <p>
                Concierge:{' '}
                <a href={site.phoneHref} className="hover:text-primary transition-colors">
                  {site.phone}
                </a>
              </p>
              <p className="text-secondary font-medium pt-space-xs">Available for International Travel</p>
            </div>
          </div>

          <div className="flex flex-col gap-space-sm">
            <span className="font-label-lg text-label-lg uppercase tracking-wider text-primary font-semibold">Editorial Visuals</span>
            <p className="font-body-sm text-body-sm">Follow our real brides and royal sangeet stories worldwide.</p>
            <div className="grid grid-cols-3 gap-space-xs pt-space-xs">
              {portfolio.slice(0, 3).map((p) => (
                <a
                  key={p.id}
                  href="#bridal-portfolio"
                  aria-label={`View portfolio: ${p.title}`}
                  className="aspect-square rounded overflow-hidden bg-surface-container-high block group"
                >
                  <SmartImage
                    src={p.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-space-lg border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-space-md font-body-sm text-body-sm text-outline">
          <p>© {new Date().getFullYear()} Zareen Henna Atelier Ltd. All rights reserved.</p>
          <div className="flex items-center gap-space-lg font-label-sm text-label-sm uppercase tracking-wider">
            {/* Placeholders: link these to your real policy pages when you have them */}
            {['Privacy Policy', 'Client Terms', 'Care Protocol'].map((t) => (
              <a key={t} href="#" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
