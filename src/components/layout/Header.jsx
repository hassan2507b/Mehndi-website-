import { Menu, Phone } from 'lucide-react';
import site from '../../data/site.js';
import images from '../../data/images.js';
import { navItems } from '../../data/nav.js';
import SmartImage from '../ui/SmartImage.jsx';

export default function Header({ activeId, scrolled, onOpenMenu }) {
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_2px_16px_rgba(0,0,0,0.08)]' : 'shadow-[0_1px_8px_rgba(0,0,0,0.04)]'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] bg-primary text-on-primary px-4 py-2 rounded"
      >
        Skip to content
      </a>

      {/* Top info bar (collapses once the page is scrolled) */}
      <div
        className={`hidden lg:block bg-primary text-on-primary overflow-hidden transition-[height] duration-300 ${
          scrolled ? 'h-0' : 'h-10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-margin-tablet lg:px-margin h-10 flex items-center justify-between font-label-sm text-label-sm tracking-wider uppercase">
          <div className="flex items-center gap-space-lg">
            <span>{site.topBarLeft}</span>
            <span className="opacity-40" aria-hidden="true">•</span>
            <a
              href={site.phoneHref}
              className="flex items-center gap-space-xs font-normal normal-case hover:text-secondary-fixed transition-colors"
            >
              <Phone size={13} aria-hidden="true" />
              {site.phone}
            </a>
          </div>
          <div className="flex items-center gap-space-lg text-secondary-fixed-dim">
            {site.topBarRight.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="h-20 max-w-7xl mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin flex items-center justify-between">
        <a href="#home" className="flex items-center gap-space-md" aria-label={`${site.name} home`}>
          <SmartImage
            src={images.logo}
            alt=""
            className="h-8 w-auto object-contain"
            fallbackClassName="h-8 w-8 rounded"
          />
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-primary tracking-tight leading-tight whitespace-nowrap">
              {site.name}
            </span>
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest whitespace-nowrap hidden 2xl:block">
              Haute Henna &amp; Bridal Couture
            </span>
          </div>
        </a>

        <nav className="hidden xl:flex items-center gap-space-md 2xl:gap-space-lg" aria-label="Main">
          {navItems.map((item) => {
            const isActive = item.ids.includes(activeId);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`font-label-lg text-label-lg transition-colors py-1 border-b whitespace-nowrap ${
                  isActive
                    ? 'text-primary font-bold border-secondary'
                    : 'text-on-surface-variant hover:text-on-surface border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-space-md">
          <a
            href="#consultation-booking"
            className="btn hidden md:inline-flex xl:hidden 2xl:inline-flex h-12 px-6 whitespace-nowrap bg-primary-container text-on-primary hover:bg-primary shadow-[0_8px_32px_-4px_rgba(88,17,26,0.18)]"
          >
            Book Bridal Appointment
          </a>
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors"
          >
            <Phone size={17} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="xl:hidden w-10 h-10 rounded-full border border-outline-variant text-primary flex items-center justify-center hover:bg-surface-container transition-colors"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
