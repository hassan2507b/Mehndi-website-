// Packages + the options of the booking form's "Service Preference" select.
export const packages = [
  {
    id: 'noor',
    serviceId: 'intimate-noor',
    badge: 'Intimate Bridal',
    name: 'The Noor Package',
    description:
      'Ideal for intimate civil weddings, nikkahs, engagement soir\u00e9es, or modern brides preferring subtle elegance.',
    price: '$450',
    per: '/ 3-hour session',
    features: [
      { text: 'Palms & back of hands to wrist' },
      { text: 'Subtle matching feet & ankle accents' },
      { text: 'Fresh organic lavender paste' },
      { text: 'Essential lemon-sugar sealant spray' },
      { text: 'Heirloom couple story integration', included: false },
    ],
    cta: 'Reserve Date',
  },
  {
    id: 'shahi',
    serviceId: 'royal-bridal',
    badge: 'Full Royal Couture',
    ribbon: 'Most Beloved Bridal',
    featured: true,
    name: 'The Shahi Royal Package',
    description:
      'Our gold-standard bridal ceremonial experience with bespoke storytelling and maximum stain saturation.',
    price: '$850',
    per: '/ 6-7 hour session',
    features: [
      { text: 'Elbows-to-fingertips palms & backs', strong: true },
      { text: 'Feet to mid-calf elaborate artwork', strong: true },
      { text: 'Hidden couple initials, dates & custom skyline' },
      { text: 'Pre-wedding motif digital sketch draft' },
      { text: 'Deluxe herbal aftercare balm & wrapping kit' },
    ],
    cta: 'Reserve Date',
  },
  {
    id: 'imperial',
    serviceId: 'destination-imperial',
    badge: 'Destination & Multi-Day',
    name: 'The Imperial Package',
    description:
      'Complete ceremonial luxury for destination weddings in Europe, UAE, North America, and South Asia.',
    price: 'From $2,200',
    per: '/ Bespoke Quote',
    features: [
      { text: 'Full Shahi Royal Bridal Henna session' },
      { text: 'Sangeet / Mehndi Night guest artist coverage (up to 40 guests)' },
      { text: 'On-site touch-up artist on ceremony morning' },
      { text: 'VIP concierge with aftercare lounge setup' },
      { text: 'Worldwide flight & accommodation packages' },
    ],
    cta: 'Request Custom Itinerary',
  },
];

export const serviceOptions = [
  { value: 'royal-bridal', label: 'The Shahi Royal Bridal ($850)' },
  { value: 'intimate-noor', label: 'The Noor Intimate Package ($450)' },
  { value: 'destination-imperial', label: 'The Imperial Destination (Custom)' },
  { value: 'sangeet-party', label: 'Party & Sangeet Lounge' },
  { value: 'indo-arabic', label: 'Indo-Arabic & Moroccan Fusion' },
  { value: 'kids-teens', label: 'Delicate Kids & Teens Mehndi' },
  { value: 'festive', label: 'Eid & Festive Celebration' },
];
