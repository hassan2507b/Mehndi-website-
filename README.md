# Zareen Henna Atelier – React website

Original single `index.html` (Tailwind CDN) ko improve karke React + Vite + Tailwind project bana diya gaya hai.
Colours, fonts, spacing aur overall luxury look original design tokens se hi liya gaya hai.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview
```

## Original mein kya theek / behtar kiya gaya

| Pehle                                                | Ab                                                                 |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| Mobile par navigation menu hi nahi tha               | Hamburger drawer (Esc, overlay click, scroll lock)                 |
| Nav links `#` par jaate the                          | Smooth scroll + scroll karte waqt active link highlight            |
| Form sirf `alert()` dikhata tha                      | Validation, error messages, loading state, thank-you panel + WhatsApp follow-up |
| "Reserve Date" / "View Details" buttons ka koi asar nahi | Service automatically form mein select ho jati hai             |
| Gallery filter sirf show/hide                        | Animated filter + full-screen lightbox (arrows, Esc, swipe buttons)|
| 2 overlap hone wale WhatsApp buttons                 | 1 floating WhatsApp + back-to-top                                  |
| Tailwind CDN, 2 baar Material Symbols font, scrollbar hidden | Tailwind build, self-hosted fonts, lucide icons, scrollbar wapas |
| Images mein `alt` nahi, no `<title>`/meta            | Alt texts, SEO title/description, OG tags, JSON-LD, favicon         |
| `rounded-full` sirf 0.75rem tha (circles square-ish)  | Asli circle / pill                                                 |
| Sirf Home content                                    | Naye sections: Bridal Journey (process) aur FAQ                     |
| Image link toot jaye to broken icon                  | Lazy loading + graceful fallback tile                              |
| Reduced-motion / keyboard / focus support nahi       | Reduced-motion, skip link, focus rings, ARIA labels                |

## Folder structure

```
src/
  App.jsx
  data/          <- sara text/prices/images yahin se badlein (services, packages, faq, portfolio ...)
  components/
    layout/      Header, MobileMenu, Footer, FloatingActions
    sections/    Hero, About, Services, Portfolio(+Lightbox), Testimonials, Packages, Process, Faq, Booking
    ui/          SmartImage, Reveal, SectionHeading, WhatsAppIcon
  hooks/         useActiveSection, useScrollY, useLockBodyScroll
  lib/           validate.js, submitInquiry.js
```

## Zaroori baatein

- **Booking form real mein tab bhejega jab endpoint set hoga.** `.env.example` ko `.env` banayein aur
  `VITE_FORM_ENDPOINT` mein Formspree/Getform/apni API ka URL dalein. Abhi demo mode hai (sirf simulate karta hai).
- **Images** original site ke Google CDN links hain (`src/data/images.js`). Agar kabhi expire hon to apni images
  `public/images/` mein rakh kar wahin se path badal dein.
- Footer ke **Privacy Policy / Client Terms / Care Protocol** links abhi placeholders hain.
- Process aur FAQ ka text sirf original site ki baaton (12-hour reply, 30% retainer, 48-hour stain, travel) se banaya gaya hai;
  `src/data/faq.js` aur `process.js` mein apni marzi se badal sakte hain.
