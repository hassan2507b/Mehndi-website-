const site = {
  name: 'Zareen Henna Atelier',
  shortName: 'Zareen Atelier',
  tagline: 'Haute Henna & Bridal Couture',
  phone: '+44 20 7946 0912',
  phoneHref: 'tel:+442079460912',
  email: 'atelier@zareenhenna.com',
  whatsappNumber: '442079460912',
  whatsappDefaultText:
    'Hello Zareen Henna Atelier, I am inquiring about bridal mehndi dates',
  topBarLeft: 'Mayfair & South Kensington | Worldwide Destination Bridal',
  topBarRight: ['Bespoke Organics Certified', 'Private Atelier Salon'],
};

export const whatsappLink = (text = site.whatsappDefaultText) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export default site;
