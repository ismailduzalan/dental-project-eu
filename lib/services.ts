export type ServicePriceOption = {
  label: string;
  price: string;
};

export type DentalService = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  description: string;
  longDescription: string;
  benefits: readonly string[];
  imageSrc: string;
  cardBackgroundSrc: string;
  priceOptions: readonly ServicePriceOption[];
  priceNote: string;
  color: string;
};

export const DENTAL_SERVICES: readonly DentalService[] = [
  {
    slug: 'dental-implants',
    title: 'Dental Implants',
    seoTitle: 'Dental Implants in Istanbul, Turkey',
    seoDescription:
      'Fixed EUR prices for dental implants in Istanbul from 190 EUR. Turkish, Osstem, and Astra implant options at Magnahill Dental Clinic for international patients.',
    description:
      'Transform your smile with advanced dental implants that look and feel natural. Each implant is planned to match your jaw structure for long-lasting comfort and durability.',
    longDescription:
      'Dental implants are the most durable solution for missing teeth. At Magnahill Dental in Bayrampaşa, Istanbul, we use digital planning and internationally recognised implant systems to restore function and aesthetics. Treatment plans are tailored for international patients travelling to Turkey for dental care.',
    benefits: [
      'Natural look and stable bite',
      'Multiple implant brands to match your budget',
      'Digital planning for precise placement',
      'Fixed all-inclusive EUR pricing',
      'Ideal for medical tourism patients',
    ],
    imageSrc: '/dentalimplantlogo.png',
    cardBackgroundSrc: '/implant3.jpeg',
    priceOptions: [
      { label: 'Turkish Dental Implant', price: '190 €' },
      { label: 'Swiss or Korean Dental Implant (Osstem)', price: '280 €' },
      { label: 'German Dental Implant (Astra)', price: '500 €' },
    ],
    priceNote:
      'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    slug: 'zirconia-crowns',
    title: 'Zirconium Crown',
    seoTitle: 'Zirconia Crowns in Istanbul, Turkey',
    seoDescription:
      'Premium zirconia crowns in Istanbul from 190 EUR per tooth. Strong, aesthetic restorations at Magnahill Dental Clinic for international patients.',
    description:
      'Choose premium zirconia crowns for a strong, natural-looking restoration. They are stain-resistant, biocompatible, and ideal for visible teeth that need both beauty and durability.',
    longDescription:
      'Zirconia crowns combine exceptional strength with a natural translucent appearance. Our clinic designs each crown to match your bite, gum line, and smile aesthetics — a popular choice for full-mouth restoration and smile makeovers in Istanbul.',
    benefits: [
      'High strength for back and front teeth',
      'Metal-free and biocompatible',
      'Stain-resistant, long-lasting colour',
      'Natural translucency',
      'Fixed price per crown in EUR',
    ],
    imageSrc: '/zirkonyumlogo.png',
    cardBackgroundSrc: '/card_zirconium.png',
    priceOptions: [{ label: '', price: '190 €' }],
    priceNote:
      'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    slug: 'porcelain-crowns',
    title: 'Porcelain Crown',
    seoTitle: 'Porcelain Crowns in Istanbul, Turkey',
    seoDescription:
      'Porcelain crowns in Istanbul from 150 EUR. Aesthetic tooth restorations at Magnahill Dental Clinic with transparent pricing for international patients.',
    description:
      'Get a brighter, more balanced smile with custom porcelain crowns. These restorations correct chips, gaps, and discoloration while keeping a natural appearance.',
    longDescription:
      'Porcelain crowns restore damaged teeth while preserving a lifelike appearance. They are an excellent option for patients seeking affordable aesthetic dentistry in Turkey without compromising on quality or comfort.',
    benefits: [
      'Excellent aesthetic results',
      'Custom shade matching',
      'Durable everyday function',
      'Suitable for visible teeth',
      'All-inclusive fixed pricing',
    ],
    imageSrc: '/porselenlogo.png',
    cardBackgroundSrc: '/porselenn.jpeg',
    priceOptions: [{ label: '', price: '150 €' }],
    priceNote:
      'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    slug: 'laminate-veneers',
    title: 'Laminate Crown',
    seoTitle: 'Laminate Veneers & Smile Design in Istanbul',
    seoDescription:
      'Laminate veneers and smile design in Istanbul from 290 EUR per tooth. Minimal-prep aesthetic dentistry at Magnahill Dental Clinic.',
    description:
      'We redesign the shape, color, and alignment of your teeth with minimal intervention. Achieve a natural and lasting whiteness with ultra-thin porcelain veneers that preserve your natural tooth structure.',
    longDescription:
      'Laminate veneers are ideal for smile design cases where minimal tooth preparation is preferred. Our dentists plan each case digitally to deliver harmonious proportions, brighter shade, and a confident smile for international patients visiting Istanbul.',
    benefits: [
      'Minimal tooth preparation',
      'Smile design and shade planning',
      'Ultra-thin porcelain aesthetics',
      'Fast transformation for travellers',
      'Fixed EUR price per unit',
    ],
    imageSrc: '/gulustasarimi2.png',
    cardBackgroundSrc: '/laminatee.png',
    priceOptions: [{ label: '', price: '290 €' }],
    priceNote:
      'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-pink-500 to-pink-600',
  },
  {
    slug: 'dental-fillings',
    title: 'Dental Filling',
    seoTitle: 'Dental Fillings in Istanbul, Turkey',
    seoDescription:
      'Aesthetic dental fillings in Istanbul from 90 EUR. Treat decay and restore teeth at Magnahill Dental Clinic with fixed transparent pricing.',
    description:
      'Restore decayed or damaged teeth with aesthetic, durable dental fillings that preserve your natural structure and prevent further problems.',
    longDescription:
      'Modern composite fillings restore tooth structure while blending with your natural enamel. Early treatment prevents deeper decay and protects long-term oral health during your stay in Istanbul.',
    benefits: [
      'Tooth-coloured aesthetic materials',
      'Quick single-visit treatment',
      'Preserves healthy tooth structure',
      'Prevents further decay',
      'Affordable fixed EUR price',
    ],
    imageSrc: '/DentalFilling.png',
    cardBackgroundSrc: '/frfr.jpeg',
    priceOptions: [{ label: '', price: '90 €' }],
    priceNote:
      'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    seoTitle: 'Root Canal Treatment in Istanbul, Turkey',
    seoDescription:
      'Comfortable root canal treatment in Istanbul from 190 EUR. Save your natural tooth at Magnahill Dental Clinic with modern endodontic care.',
    description:
      'Save your natural tooth with modern and comfortable root canal treatment. We clean and seal the canals precisely to stop infection and protect your tooth for years.',
    longDescription:
      'Root canal therapy removes infection from inside the tooth and seals it to prevent future problems. Our team uses contemporary techniques for a comfortable experience, helping you keep your natural tooth instead of extracting it.',
    benefits: [
      'Saves the natural tooth',
      'Modern comfortable techniques',
      'Precise canal cleaning and sealing',
      'Stops pain and infection',
      'Fixed all-inclusive pricing',
    ],
    imageSrc: '/rootkanallogo.png',
    cardBackgroundSrc: '/rootcanal_card.jpg',
    priceOptions: [{ label: '', price: '190 €' }],
    priceNote:
      'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    slug: 'complete-dentures',
    title: 'Complete Dentures',
    seoTitle: 'Complete Dentures in Istanbul, Turkey',
    seoDescription:
      'Custom complete dentures in Istanbul from 750 EUR per arch. Comfortable full-arch prosthetics at Magnahill Dental Clinic for international patients.',
    description:
      'Restore comfort and confidence with custom complete dentures made for your mouth. Digital scanning improves fit, stability, and natural appearance for everyday use.',
    longDescription:
      'Complete dentures replace missing teeth across a full arch with a custom-made prosthesis. Digital impressions help us achieve a secure fit and natural appearance so you can eat and smile with confidence.',
    benefits: [
      'Custom fit with digital scanning',
      'Natural appearance and lip support',
      'Restores chewing function',
      'Single arch or full-mouth options',
      'Transparent EUR pricing',
    ],
    imageSrc: '/FULLPROTEZ.png',
    cardBackgroundSrc: '/protez.jpg',
    priceOptions: [{ label: 'Single Arch Pricing', price: '750 €' }],
    priceNote:
      'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    seoTitle: 'Teeth Whitening in Istanbul, Turkey',
    seoDescription:
      'Professional teeth whitening in Istanbul from 190 EUR for all teeth. Includes scaling at Magnahill Dental Clinic with fixed EUR pricing.',
    description:
      'We help you achieve a cleaner and whiter appearance in a short time by removing deep stains. Professional dental scaling is included.',
    longDescription:
      'Professional whitening removes stubborn stains and brightens your smile in a short visit. Treatment includes dental scaling for a clean foundation, making it a popular add-on for patients completing other cosmetic treatments in Istanbul.',
    benefits: [
      'Visible whitening in one visit',
      'Professional scaling included',
      'Safe clinic-supervised treatment',
      'Ideal before events or smile makeovers',
      'Fixed price for all teeth',
    ],
    imageSrc: '/parlatma.png',
    cardBackgroundSrc: '/whitening.jpeg',
    priceOptions: [{ label: 'All teeth', price: '190 €' }],
    priceNote:
      'The cost approved for your planned treatment is fixed; no additional fees or hidden costs will be applied throughout the process.',
    color: 'from-teal-500 to-cyan-600',
  },
] as const;

export function getAllServiceSlugs(): string[] {
  return DENTAL_SERVICES.map((service) => service.slug);
}

export function getServiceBySlug(slug: string): DentalService | undefined {
  return DENTAL_SERVICES.find((service) => service.slug === slug);
}
