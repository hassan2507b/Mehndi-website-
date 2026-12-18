import images from './images.js';

export const portfolioFilters = [
  { id: 'all', label: 'All Works' },
  { id: 'royal', label: 'Royal Bridal' },
  { id: 'arabic', label: 'Indo-Arabic' },
  { id: 'mandalas', label: 'Intricate Mandalas' },
  { id: 'stain', label: 'Stain Results' },
];

export const portfolio = [
  {
    id: 'amina-farhan',
    category: 'royal',
    label: 'Maharani Heritage',
    title: 'Amina & Farhan',
    detail: 'Dorchester London \u00b7 Mughal Court Lattice Motif',
    image: images.pRoyal1,
    alt: 'Intricate royal bridal mehndi on hands with heirloom kundan rings and gold embroidery',
  },
  {
    id: 'meera-dev',
    category: 'royal',
    label: 'Royal Portraiture',
    title: 'Meera & Dev',
    detail: 'Udaipur Palace \u00b7 Hidden Wedding Vows in Calligraphy',
    image: images.pRoyal2,
    alt: 'Bride in a crimson lehenga showing ornate mehndi and gold bangles',
  },
  {
    id: 'rhea-kapoor',
    category: 'mandalas',
    label: 'Sacred Symmetry',
    title: 'Rhea Kapoor',
    detail: 'The Savoy London \u00b7 Seven-Layer Concentric Mandala',
    image: images.pMandala,
    alt: 'Close-up of a bride\u2019s palm with a symmetrical sacred geometry mandala and fine lace netting',
  },
  {
    id: 'deep-mahogany',
    category: 'stain',
    label: '48-Hour Peak Maturation',
    title: 'Deep Mahogany Stain',
    detail: 'Pure Organic Lavender Batch \u00b7 No Chemicals',
    image: images.pStain,
    alt: 'Deep burgundy henna stain 48 hours after application beside white wedding attire',
  },
  {
    id: 'sana-bilal',
    category: 'royal',
    label: 'Bridal Feet Couture',
    title: 'Sana & Bilal',
    detail: "Villa d'Este, Lake Como \u00b7 Paisley Jhumka Cuffs",
    image: images.pFeet,
    alt: 'Bridal feet henna reaching mid-calf with anklet motifs and red silk',
  },
  {
    id: 'fatima-al-sabah',
    category: 'arabic',
    label: 'Indo-Arabic Haute',
    title: 'Fatima Al-Sabah',
    detail: 'Armani Hotel Dubai \u00b7 Negative Space Floral Trail',
    image: images.pArabic,
    alt: 'Indo-Arabic henna cascading from the index finger across the back of the hand like a cuff',
  },
];
