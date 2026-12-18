import { ArrowUp } from 'lucide-react';
import { whatsappLink } from '../../data/site.js';
import WhatsAppIcon from '../ui/WhatsAppIcon.jsx';

// One WhatsApp button (the original had two overlapping ones) + back-to-top.
export default function FloatingActions({ showTop }) {
  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-3">
      <a
        href="#home"
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`w-11 h-11 rounded-full bg-surface-container-lowest text-primary border border-outline-variant/60 shadow-lg flex items-center justify-center hover:bg-surface-container transition-all duration-300 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </a>

      <div className="relative group">
        <div className="hidden sm:block absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap bg-primary text-surface-container-lowest font-label-sm text-label-sm px-3 py-1.5 rounded shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
          Direct Concierge · Chat with our Master Artist
          <span className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rotate-45" />
        </div>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="relative w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-transform border-2 border-secondary-fixed"
        >
          <span className="absolute inset-0 rounded-full border-2 border-secondary animate-ping opacity-25" aria-hidden="true" />
          <WhatsAppIcon />
        </a>
      </div>
    </div>
  );
}
