export const siteContent = {
  brand: {
    project: 'SOL Levante',
    developer: 'SOL Properties',
  },
  hero: {
    eyebrow: 'Rise to a New Lifestyle',
    headline: 'A First-of-Its-Kind Wellness Community in JVT',
    subcopy:
      'Nestled in Jumeirah Village Triangle, SOL Levante is a sanctuary of balance and connection — designed to harmonize modern living with nature.',
    primaryCta: 'Register Your Interest Now',
    secondaryCta: 'Watch the Film',
    backgroundImage: '/images/exterior-day.webp',
  },
  film: {
    eyebrow: 'The Film',
    heading: 'Step into a new way of living.',
    description:
      'A cinematic tour of SOL Levante — its U-shaped silhouette, vibrant podium, and the horizon views that define every residence.',
    youtubeId: 'E8TyTptCLyo',
    poster: '/images/exterior-night.webp',
  },
  about: {
    eyebrow: 'The Project',
    heading: 'A sanctuary where the horizon becomes your home.',
    paragraphs: [
      'Nestled in Jumeirah Village Triangle, SOL Levante is a sanctuary of balance and connection. Its U-shaped design maximizes natural light, seamlessly blending indoor and outdoor living.',
      'Inspired by the horizon, it offers breathtaking views of the Dubai Marina Skyline. A vibrant podium features a swimming pool, gym, outdoor cinema, and event spaces — fostering a strong sense of community.',
      'Thoughtfully designed residences cater to families, couples, and individuals, harmonizing modern living with nature. With lush gardens, serene water features, and easy access to Dubai’s major roads, SOL Levante is where tranquility meets convenience.',
    ],
    stats: [
      { label: 'Location', value: 'JVT, Dubai' },
      { label: 'Handover', value: 'Q3 2028' },
      { label: 'Unit Types', value: '4 Layouts' },
      { label: 'Views', value: 'Marina Skyline' },
    ],
    gallery: [
      { src: '/images/exterior-aerial.webp', alt: 'SOL Levante aerial render', span: 'col-span-8 row-span-3' },
      { src: '/images/exterior-arch.webp', alt: 'SOL Levante architectural detail', span: 'col-span-4 row-span-3' },
      { src: '/images/bhk-2-5-living.webp', alt: 'SOL Levante living and dining', span: 'col-span-4 row-span-2' },
      { src: '/images/bedroom.webp', alt: 'SOL Levante bedroom', span: 'col-span-4 row-span-2' },
      { src: '/images/studio.webp', alt: 'SOL Levante studio', span: 'col-span-4 row-span-2' },
    ],
  },
  residences: {
    eyebrow: 'Residences',
    heading: 'Thoughtfully designed homes for every way of living.',
    intro:
      'Studios to spacious family residences — every layout is crafted for natural light, flow, and a calm, elevated everyday.',
    units: [
      {
        name: 'Studio',
        image: '/images/studio.webp',
        description:
          'A compact, light-filled studio designed for effortless modern living and curated wellness moments.',
        floorplan: '/images/factsheet-05.jpg',
      },
      {
        name: '1 Bedroom',
        image: '/images/bedroom.webp',
        description:
          'An intimate one-bedroom layout with an open living area, balcony, and refined natural finishes.',
        floorplan: '/images/factsheet-11.jpg',
      },
      {
        name: '1 Bedroom + Study',
        image: '/images/living-dining-1-5.webp',
        description:
          'A flexible one-bedroom residence with a dedicated study — ideal for work-from-home professionals.',
        floorplan: '/images/factsheet-05.jpg',
      },
      {
        name: '2.5 Bedroom + Study',
        image: '/images/bhk-2-5-living.webp',
        description:
          'A generous family-sized layout with a half-bedroom and study, perfect for growing households.',
        floorplan: '/images/factsheet-11.jpg',
      },
    ],
  },
  amenities: {
    eyebrow: 'Amenities',
    heading: 'A vibrant podium of wellness, connection, and play.',
    featured: [
      { name: 'Gym', image: '/images/amenity-gym.webp' },
      { name: 'Residence Lobby', image: '/images/amenity-lobby.webp' },
      { name: 'Co-Working Space', image: '/images/amenity-coworking.webp' },
      { name: 'Kids Play Area', image: '/images/amenity-kids.webp' },
      { name: 'Office Lobby', image: '/images/amenity-office-lobby.webp' },
      { name: 'Spa & Changing Rooms', image: '/images/amenity-changing.webp' },
    ],
    extras: [
      { name: 'Swimming Pool', icon: 'pool' },
      { name: 'Outdoor Cinema', icon: 'cinema' },
      { name: 'Event Spaces', icon: 'event' },
      { name: 'Lush Gardens', icon: 'garden' },
      { name: 'Water Features', icon: 'water' },
      { name: 'Community Podium', icon: 'podium' },
    ],
  },
  location: {
    eyebrow: 'Location',
    heading: 'Jumeirah Village Triangle, Dubai.',
    description:
      'A serene pocket of Dubai with seamless access to Sheikh Mohammed Bin Zayed Road, Al Khail Road, and the city’s most loved destinations.',
    highlights: [
      { label: 'Dubai Marina', value: '10 min' },
      { label: 'Mall of the Emirates', value: '15 min' },
      { label: 'Downtown Dubai', value: '22 min' },
      { label: 'DXB Airport', value: '28 min' },
    ],
  },
  paymentPlan: {
    eyebrow: 'Payment Plan',
    heading: 'A flexible, transparent plan — designed for confidence.',
    intro:
      'A staged plan from booking through handover in Q3 2028 — every milestone clearly defined.',
    rows: [
      { milestone: 'Initial Payment', percent: '10%', timing: 'On Booking' },
      { milestone: 'Down Payment', percent: '10%', timing: 'Within 30 days of Booking' },
      { milestone: '1st Installment', percent: '7.5%', timing: '6 months from SPA' },
      { milestone: '2nd Installment', percent: '7.5%', timing: '12 months from SPA' },
      { milestone: '3rd Installment', percent: '7.5%', timing: '18 months from SPA' },
      { milestone: '4th Installment', percent: '7.5%', timing: '24 months from SPA' },
      { milestone: 'Final Installment', percent: '50%', timing: 'On Handover (Q3 2028)' },
    ],
  },
  contact: {
    eyebrow: 'Get in Touch',
    heading: 'Get Guidance from Our Experts',
    description:
      'Leave your details and our property consultants will share availability, pricing, and the full digital brochure.',
  },
  footer: {
    copyright: `© SOL Properties ${new Date().getFullYear()}. All rights reserved.`,
    tagline: 'A sanctuary of balance, connection, and elevated living in Jumeirah Village Triangle.',
  },
} as const;
