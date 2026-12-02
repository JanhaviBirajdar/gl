/**
 * Gokarna Realty — Editable Pune Land & Plot Listings
 *
 * NOTE: All entries below are clearly marked DEMO LISTINGS (`isDemo: true`)
 * using realistic Pune reference formats until actual live inventory is added.
 * 1 Guntha = 1,089 sq.ft (standard Maharashtra land measurement).
 */

export type PropertyCategory =
  | 'Residential Land'
  | 'Commercial Land'
  | 'Agricultural Land';

export type PuneLocality =
  | 'Hinjewadi Phase 3'
  | 'Wagholi'
  | 'Mulshi'
  | 'Kharadi–Lohegaon'
  | 'Saswad–Purandar'
  | 'Baner–Sus';

export interface PropertyListing {
  id: string;
  title: string;
  locality: PuneLocality;
  microLocation: string;
  propertyType: PropertyCategory;
  areaSqFt: number;
  areaGuntha: number;
  priceInr: number;
  priceDisplay: string;
  pricePerSqFt: number;
  dimensions: string;
  facing: string;
  roadAccess: string;
  image: string;
  description: string;
  highlights: string[];
  isDemo: boolean;
}

export const PUNE_LOCALITIES: PuneLocality[] = [
  'Hinjewadi Phase 3',
  'Wagholi',
  'Mulshi',
  'Kharadi–Lohegaon',
  'Saswad–Purandar',
  'Baner–Sus',
];

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  'Residential Land',
  'Commercial Land',
  'Agricultural Land',
];

export const BUDGET_OPTIONS = [
  { label: 'All Budgets', value: 'all' },
  { label: 'Under ₹50 Lakhs', value: 'under-50l' },
  { label: '₹50 Lakhs – ₹1 Crore', value: '50l-1cr' },
  { label: '₹1 Crore – ₹2.5 Crore', value: '1cr-2.5cr' },
  { label: 'Above ₹2.5 Crore', value: 'above-2.5cr' },
] as const;

export const PLOT_SIZE_OPTIONS = [
  { label: 'All Plot Sizes', value: 'all' },
  { label: 'Up to 2,500 sq.ft', value: 'up-to-2500' },
  { label: '2,500 – 5,000 sq.ft', value: '2500-5000' },
  { label: '5,000 – 15,000 sq.ft', value: '5000-15000' },
  { label: '15,000+ sq.ft / Acreage', value: '15000-plus' },
] as const;

export const PROPERTY_LISTINGS: PropertyListing[] = [
  {
    id: 'GR-PUN-101',
    title: 'Sahyadri Crest Residential Plot',
    locality: 'Hinjewadi Phase 3',
    microLocation: 'Near Rajiv Gandhi Infotech Corridor, West Pune',
    propertyType: 'Residential Land',
    areaSqFt: 2400,
    areaGuntha: 2.2,
    priceInr: 7200000,
    priceDisplay: '₹72.0 Lakhs',
    pricePerSqFt: 3000,
    dimensions: '40 ft × 60 ft',
    facing: 'East Facing',
    roadAccess: '30 ft Internal Paved Road',
    image: '/images/plot-hinjewadi.jpg',
    description:
      'Well-proportioned residential plot situated near the Hinjewadi Phase 3 employment corridor, featuring levelled terrain, tree-lined internal access, and scenic foothill views.',
    highlights: [
      'Levelled rectangular plot geometry',
      'Proximity to Hinjewadi IT hubs & Metro corridor',
      'Direct access via 30 ft internal road',
      'Peaceful residential surroundings',
    ],
    isDemo: true,
  },
  {
    id: 'GR-PUN-102',
    title: 'Nagar Road Corner Commercial Parcel',
    locality: 'Wagholi',
    microLocation: 'Pune–Ahilyanagar Highway Belt, East Pune',
    propertyType: 'Commercial Land',
    areaSqFt: 6534,
    areaGuntha: 6.0,
    priceInr: 22869000,
    priceDisplay: '₹2.29 Cr',
    pricePerSqFt: 3500,
    dimensions: '66 ft × 99 ft',
    facing: 'North-East Corner',
    roadAccess: '60 ft Highway Link Frontage',
    image: '/images/plot-wagholi.jpg',
    description:
      'High-visibility corner land parcel positioned along the growing Wagholi–Kharadi east corridor, suited for showroom, retail, or boutique commercial development.',
    highlights: [
      'Dual-side corner road visibility',
      '6 Guntha contiguous rectangular parcel',
      'Strong connectivity toward Kharadi & Pune Airport',
      'High daily commuter corridor frontage',
    ],
    isDemo: true,
  },
  {
    id: 'GR-PUN-103',
    title: 'Mulshi Valley Horizon Villa Plot',
    locality: 'Mulshi',
    microLocation: 'Paud–Mulshi Scenic Ridge, West Pune',
    propertyType: 'Residential Land',
    areaSqFt: 5445,
    areaGuntha: 5.0,
    priceInr: 8167500,
    priceDisplay: '₹81.7 Lakhs',
    pricePerSqFt: 1500,
    dimensions: '55 ft × 99 ft',
    facing: 'North Facing',
    roadAccess: '24 ft Stone-Paved Avenue',
    image: '/images/plot-mulshi.jpg',
    description:
      'Elevated 5-Guntha hillside plot overlooking the Sahyadri valley ridges in Mulshi. Designed for serene weekend villas and low-density estate living near Pune.',
    highlights: [
      'Panoramic Sahyadri hill and valley vista',
      '5 Guntha spacious villa footprint',
      'Accessible drive from Chandni Chowk & Kothrud',
      'Natural slope drainage and stone boundary',
    ],
    isDemo: true,
  },
  {
    id: 'GR-PUN-104',
    title: 'Avenue Greens Bungalow Plot',
    locality: 'Kharadi–Lohegaon',
    microLocation: 'Eastern IT & Airport Belt, Pune',
    propertyType: 'Residential Land',
    areaSqFt: 3267,
    areaGuntha: 3.0,
    priceInr: 13068000,
    priceDisplay: '₹1.31 Cr',
    pricePerSqFt: 4000,
    dimensions: '49.5 ft × 66 ft',
    facing: 'East Facing',
    roadAccess: '40 ft Avenue Road',
    image: '/images/plot-kharadi.jpg',
    description:
      '3-Guntha prime residential bungalow plot located within easy reach of Kharadi IT parks, Viman Nagar, and Pune International Airport.',
    highlights: [
      'Established residential neighbourhood',
      'Quick reach to EON IT Park & Viman Nagar',
      'Wide 40 ft frontage avenue',
      'Ideal dimensions for an independent luxury bungalow',
    ],
    isDemo: true,
  },
  {
    id: 'GR-PUN-105',
    title: 'Purandar Valley Agricultural Estate',
    locality: 'Saswad–Purandar',
    microLocation: 'Saswad–Jejuri Belt, South-East Pune',
    propertyType: 'Agricultural Land',
    areaSqFt: 21780,
    areaGuntha: 20.0,
    priceInr: 4356000,
    priceDisplay: '₹43.6 Lakhs',
    pricePerSqFt: 200,
    dimensions: '132 ft × 165 ft',
    facing: 'South-East Facing',
    roadAccess: '20 ft Approach Road',
    image: '/images/plot-saswad.jpg',
    description:
      'Half-acre (20 Guntha) fertile agricultural land parcel in the peaceful Saswad–Purandar valley, suitable for organic farming, orchards, or long-term rural landholding.',
    highlights: [
      'Contiguous 20 Guntha (0.5 Acre) agricultural parcel',
      'Scenic Purandar hill backdrop',
      'Note: Agricultural land eligibility as per Maharashtra norms',
      'Peaceful open landscape away from urban congestion',
    ],
    isDemo: true,
  },
  {
    id: 'GR-PUN-106',
    title: 'Sus Ridge Panoramic View Plot',
    locality: 'Baner–Sus',
    microLocation: 'Sus–Pashan Foothills, North-West Pune',
    propertyType: 'Residential Land',
    areaSqFt: 4356,
    areaGuntha: 4.0,
    priceInr: 23958000,
    priceDisplay: '₹2.40 Cr',
    pricePerSqFt: 5500,
    dimensions: '60 ft × 72.6 ft',
    facing: 'West-North Corner',
    roadAccess: '36 ft Concrete Road',
    image: '/images/plot-baner-sus.jpg',
    description:
      'Exclusive 4-Guntha elevated residential land parcel in the sought-after Baner–Sus corridor, combining urban connectivity with ridge-top views.',
    highlights: [
      'Elevated views over West Pune',
      'Minutes from Mumbai–Bengaluru Highway & Baner',
      '4 Guntha generous corner configuration',
      'Strong residential neighbourhood demand',
    ],
    isDemo: true,
  },
];
