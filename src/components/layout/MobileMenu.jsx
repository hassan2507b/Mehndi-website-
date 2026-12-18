import { useEffect, useRef } from 'react';
import { X, Phone, Mail, ArrowRight } from 'lucide-react';
import site, { whatsappLink } from '../../data/site.js';
import { navItems } from '../../data/nav.js';
import useLockBodyScroll from '../../hooks/useLockBodyScroll.js';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';

export default function MobileMenu({ open, onClose, activeId }) {
  const closeRef = useRef(null);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-primary/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-surface shadow-2xl flex flex-col animate-fade-in overflow-y-auto">
        <div className="h-20 px-margin-mobile flex items-center justify-between border-b border-surface-container-high shrink-0">
          <span className="font-headline-sm text-headline-sm text-primary">{site.shortName}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-10 h-10 rounded-full border border-outline-variant text-primary flex items-center justify-center hover:bg-surface-container transition-colors"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="px-margin-mobile py-space-lg flex flex-col" aria-label="Mobile">
          {navItems.map((item) => {
            const isActive = item.ids.includes(activeId);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={isActive ? 'location' : undefined}
                className={`font-serif text-[24px] py-3 border-b border-surface-container-high transition-colors ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="px-margin-mobile pb-space-lg mt-auto flex flex-col gap-space-md">
          <a
            href="#consultation-booking"
            onClick={onClose}
            className="btn h-12 px-6 bg-primary text-on-primary hover:bg-primary-container"
          >
            Book Bridal Appointment <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn h-12 px-6 border border-secondary/50 text-primary hover:bg-secondary-fixed/30">
            <WhatsAppIcon className="w-5 h-5 text-[#25D366]" /> Chat on WhatsApp
          </a>
          <div className="flex flex-col gap-2 font-body-sm text-body-sm text-on-surface-variant pt-2">
            <a href={site.phoneHref} className="flex items-center gap-2 hover:text-primary">
              <Phone size={15} aria-hidden="true" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-primary">
              <Mail size={15} aria-hidden="true" /> {site.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
