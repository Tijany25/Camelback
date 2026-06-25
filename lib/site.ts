/** Single source of truth for business NAP + SEO data. Edit these to match reality. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://camelbackhardscapes.com').replace(/\/$/, '')

export const BUSINESS = {
  name: 'Camelback Hardscapes',
  legalName: 'Camelback Hardscapes',
  tagline: 'Luxury Hardscapes & Landscapes',
  description:
    'Camelback Hardscapes is a premier hardscape and landscape company in Scottsdale, AZ, specializing in transforming outdoor spaces into stunning retreats — custom patios, walkways, retaining walls, pavers, outdoor living features, and landscape design & maintenance.',
  phone: '+1-480-600-8011',
  phoneDisplay: '(480) 600-8011',
  email: 'info@camelbackhardscapes.com',
  address: {
    street: '7135 E Camelback Rd, Ste 230',
    city: 'Scottsdale',
    region: 'AZ',
    postalCode: '85251',
    country: 'US',
  },
  geo: { lat: 33.5017144, lng: -111.9277817 }, // Camelback Rd, Scottsdale
  areaServed: ['Scottsdale', 'Paradise Valley', 'Arcadia', 'Phoenix', 'Fountain Hills', 'Cave Creek', 'Greater Phoenix Metro'],
  services: [
    'Hardscape Design & Installation',
    'Custom Patios',
    'Walkways & Pathways',
    'Retaining Walls',
    'Pavers & Driveways',
    'Outdoor Living & Fire Features',
    'Landscape Design',
    'Landscape Maintenance',
  ],
  sameAs: [
    'https://www.instagram.com/camelbackhardscapes/',
    'https://www.google.com/maps/place/Camelback+Hardscapes',
  ],
  priceRange: '$$$',
  founded: '2024',
}

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'What areas do you serve?',
    a: 'We serve Scottsdale, Paradise Valley, Arcadia, and the Greater Phoenix Metro, creating luxury outdoor spaces throughout the Valley.',
  },
  {
    q: 'What hardscape services do you offer?',
    a: 'Custom patios, walkways and pathways, retaining walls, pavers and driveways, outdoor living and fire features, plus full landscape design and maintenance.',
  },
  {
    q: 'Do you handle both design and installation?',
    a: 'Yes. We design and build complete outdoor environments in-house — from the first concept through final installation — so every detail is executed to a luxury standard.',
  },
  {
    q: 'How much does a hardscape project cost?',
    a: 'Every project is custom, so pricing depends on the materials, scope, and site. We provide a tailored estimate after an initial consultation. Call, text, or message us at (480) 600-8011 to get started.',
  },
  {
    q: 'Do you offer landscape maintenance too?',
    a: 'We do — alongside our hardscape installations we offer ongoing landscape maintenance to keep your outdoor retreat looking its best year-round.',
  },
  {
    q: 'How do I get started?',
    a: 'Reach out by phone, text, or message at (480) 600-8011, or send us your details through the site and our team will follow up to schedule a consultation.',
  },
]

/**
 * Google reviews shown on the site.
 * ⚠️ PLACEHOLDER content — replace with real reviews from the Camelback
 * Hardscapes Google Business Profile (copy the reviewer name + text + rating).
 * These are realistic samples so the section looks right, NOT real reviews.
 */
export const REVIEWS: { name: string; rating: number; text: string; date?: string }[] = [
  {
    name: 'Add a real reviewer name',
    rating: 5,
    text: 'Replace this with a real 5-star Google review. Camelback Hardscapes transformed our backyard into a true retreat — the paver patio and lighting are stunning and the crew was professional start to finish.',
    date: 'Recent',
  },
  {
    name: 'Add a real reviewer name',
    rating: 5,
    text: 'Replace this with a real Google review. Beautiful workmanship on our retaining walls and walkway, and the design team really understood the look we wanted. Highly recommend.',
    date: 'Recent',
  },
  {
    name: 'Add a real reviewer name',
    rating: 5,
    text: 'Replace this with a real Google review. From the first consultation to the finished outdoor living space, everything exceeded our expectations. Worth every penny.',
    date: 'Recent',
  },
]
