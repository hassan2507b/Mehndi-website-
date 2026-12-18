// `ids` = every section that should highlight this menu item while it is on screen.
export const navItems = [
  { label: 'Home', href: '#home', ids: ['home'] },
  { label: 'About', href: '#about', ids: ['about'] },
  { label: 'Services & Packages', href: '#services-packages', ids: ['services-packages', 'packages'] },
  { label: 'Bridal Portfolio', href: '#bridal-portfolio', ids: ['bridal-portfolio'] },
  { label: 'Client Love', href: '#client-love', ids: ['client-love'] },
  { label: 'Book Consultation', href: '#consultation-booking', ids: ['process', 'faq', 'consultation-booking'] },
];

export const sectionIds = navItems.flatMap((n) => n.ids);
