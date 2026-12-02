import type { PuneLocality } from './properties';

export interface LocalityInsight {
  locality: PuneLocality;
  zone: string;
  summary: string;
  demoPriceRangePerSqFt: string;
  demoPricePerSqFtNumeric: number;
  demoPricePerGunthaNumeric: number;
  primaryUse: string;
  infrastructure: string[];
  image: string;
  mapCoords: { x: number; y: number };
  isDemoEstimate: boolean;
}

export const PUNE_INSIGHTS: LocalityInsight[] = [
  {
    locality: 'Baner–Sus',
    zone: 'North-West Pune',
    summary:
      'Established residential ridge close to Balewadi High Street, Baner, and the Mumbai–Bengaluru Highway.',
    demoPriceRangePerSqFt: '₹4,800 – ₹6,500 / sq.ft (Demo Ref.)',
    demoPricePerSqFtNumeric: 5500,
    demoPricePerGunthaNumeric: 5500 * 1089,
    primaryUse: 'Premium Residential & Villa Plots',
    infrastructure: [
      'Mumbai–Bengaluru Highway (NH-48) access',
      'Proximity to Balewadi & Baner social hub',
      'Proposed Ring Road Western alignment nearby',
    ],
    image: '/images/plot-baner-sus.jpg',
    mapCoords: { x: 28, y: 34 },
    isDemoEstimate: true,
  },
  {
    locality: 'Hinjewadi Phase 3',
    zone: 'West Pune',
    summary:
      'Fast-evolving IT and residential corridor anchored by Rajiv Gandhi Infotech Park and upcoming metro links.',
    demoPriceRangePerSqFt: '₹2,600 – ₹3,800 / sq.ft (Demo Ref.)',
    demoPricePerSqFtNumeric: 3000,
    demoPricePerGunthaNumeric: 3000 * 1089,
    primaryUse: 'Residential & Plotted Developments',
    infrastructure: [
      'Pune Metro Line 3 (Hinjewadi – Shivajinagar) corridor',
      'Rajiv Gandhi Infotech Park Phase 1, 2 & 3',
      'Connectivity toward Pirangut & Mulshi',
    ],
    image: '/images/plot-hinjewadi.jpg',
    mapCoords: { x: 18, y: 44 },
    isDemoEstimate: true,
  },
  {
    locality: 'Mulshi',
    zone: 'Western Sahyadri Belt',
    summary:
      'Lush valley and hill corridor favoured for weekend homes, retreat plots, and low-density nature estates.',
    demoPriceRangePerSqFt: '₹1,200 – ₹2,200 / sq.ft (Demo Ref.)',
    demoPricePerSqFtNumeric: 1500,
    demoPricePerGunthaNumeric: 1500 * 1089,
    primaryUse: 'Weekend Villa & Scenic Plots',
    infrastructure: [
      'Paud–Mulshi Road access via Chandni Chowk',
      'Close to Mulshi Lake & Sahyadri hill ranges',
      'Accessible weekend drive from Kothrud & Bavdhan',
    ],
    image: '/images/plot-mulshi.jpg',
    mapCoords: { x: 14, y: 63 },
    isDemoEstimate: true,
  },
  {
    locality: 'Kharadi–Lohegaon',
    zone: 'East Pune',
    summary:
      'High-demand eastern urban zone driven by EON IT Park, Viman Nagar, and airport connectivity.',
    demoPriceRangePerSqFt: '₹3,500 – ₹5,000 / sq.ft (Demo Ref.)',
    demoPricePerSqFtNumeric: 4000,
    demoPricePerGunthaNumeric: 4000 * 1089,
    primaryUse: 'Urban Residential & Bungalow Plots',
    infrastructure: [
      'EON IT Park & World Trade Center Kharadi',
      'Pune International Airport (Lohegaon)',
      'Kharadi–Shivane riverside road network',
    ],
    image: '/images/plot-kharadi.jpg',
    mapCoords: { x: 70, y: 36 },
    isDemoEstimate: true,
  },
  {
    locality: 'Wagholi',
    zone: 'North-East Pune',
    summary:
      'Expansive growth belt along Pune–Ahilyanagar Road offering larger commercial and residential land parcels.',
    demoPriceRangePerSqFt: '₹2,800 – ₹4,200 / sq.ft (Demo Ref.)',
    demoPricePerSqFtNumeric: 3500,
    demoPricePerGunthaNumeric: 3500 * 1089,
    primaryUse: 'Commercial Frontage & Residential Land',
    infrastructure: [
      'Pune–Ahilyanagar Highway frontage',
      'PMRDA Ring Road Eastern connectivity corridor',
      'Direct access to Kharadi & Magarpatta hubs',
    ],
    image: '/images/plot-wagholi.jpg',
    mapCoords: { x: 84, y: 29 },
    isDemoEstimate: true,
  },
  {
    locality: 'Saswad–Purandar',
    zone: 'South-East Pune',
    summary:
      'Scenic agricultural and long-horizon land belt framed by Purandar hills and the Saswad–Jejuri corridor.',
    demoPriceRangePerSqFt: '₹180 – ₹450 / sq.ft (Demo Ref.)',
    demoPricePerSqFtNumeric: 200,
    demoPricePerGunthaNumeric: 200 * 1089,
    primaryUse: 'Agricultural & Acreage Landholdings',
    infrastructure: [
      'Saswad–Pune Road via Dive Ghat / Hadapsar',
      'Purandar corridor regional connectivity',
      'Fertile plains and Sahyadri foothill terrain',
    ],
    image: '/images/plot-saswad.jpg',
    mapCoords: { x: 76, y: 74 },
    isDemoEstimate: true,
  },
];

export const PLOT_SIZE_BENCHMARKS = [
  { label: 'Compact Villa Plot', sqFt: 1500, guntha: 1.38 },
  { label: 'Standard Bungalow Plot', sqFt: 2400, guntha: 2.2 },
  { label: '5 Guntha Estate', sqFt: 5445, guntha: 5.0 },
  { label: '10 Guntha Corner', sqFt: 10890, guntha: 10.0 },
  { label: 'Half Acre (20 Guntha)', sqFt: 21780, guntha: 20.0 },
  { label: '1 Acre Parcel', sqFt: 43560, guntha: 40.0 },
];
