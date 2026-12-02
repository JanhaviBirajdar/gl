/**
 * Gokarna Realty — Instagram Showcase Configuration (@gokarna_realty)
 *
 * Replace entries with live Instagram post URLs and imagery when available.
 * Zero fake customer posts or fabricated social metrics.
 */

export interface InstagramShowcaseItem {
  id: string;
  type: 'photo' | 'reel';
  title: string;
  locationTag: string;
  caption: string;
  image: string;
  duration?: string;
  postUrl: string;
}

export const INSTAGRAM_SHOWCASE: InstagramShowcaseItem[] = [
  {
    id: 'ig-1',
    type: 'reel',
    title: 'Golden Hour Over Mulshi Ridges',
    locationTag: 'Mulshi, Pune',
    caption:
      'Aerial drone flyover showcasing hillside plot contours and Sahyadri valley views near Pune.',
    image: '/images/plot-mulshi.jpg',
    duration: '0:38 Reel',
    postUrl: 'https://www.instagram.com/gokarna_realty/',
  },
  {
    id: 'ig-2',
    type: 'photo',
    title: 'West Pune Growth Corridor',
    locationTag: 'Hinjewadi Phase 3',
    caption:
      'Planned residential avenues and green surroundings along Pune’s western IT corridor.',
    image: '/images/plot-hinjewadi.jpg',
    postUrl: 'https://www.instagram.com/gokarna_realty/',
  },
  {
    id: 'ig-3',
    type: 'reel',
    title: 'Prime Highway Frontage Tour',
    locationTag: 'Wagholi, East Pune',
    caption:
      'Site tour highlighting corner access and connectivity along the Pune–Ahilyanagar belt.',
    image: '/images/plot-wagholi.jpg',
    duration: '0:45 Reel',
    postUrl: 'https://www.instagram.com/gokarna_realty/',
  },
  {
    id: 'ig-4',
    type: 'photo',
    title: 'Elevated Villa Perspectives',
    locationTag: 'Baner–Sus, Pune',
    caption:
      'Evening light across elevated residential plots overlooking the western Pune skyline.',
    image: '/images/plot-baner-sus.jpg',
    postUrl: 'https://www.instagram.com/gokarna_realty/',
  },
  {
    id: 'ig-5',
    type: 'reel',
    title: 'Kharadi–Lohegaon Enclave',
    locationTag: 'Kharadi, East Pune',
    caption:
      'Walkthrough of tree-lined bungalow plots minutes from Eastern Pune business hubs.',
    image: '/images/plot-kharadi.jpg',
    duration: '0:32 Reel',
    postUrl: 'https://www.instagram.com/gokarna_realty/',
  },
  {
    id: 'ig-6',
    type: 'photo',
    title: 'Purandar Valley Open Acreage',
    locationTag: 'Saswad–Purandar',
    caption:
      'Morning light across expansive agricultural and estate landholdings in South-East Pune.',
    image: '/images/plot-saswad.jpg',
    postUrl: 'https://www.instagram.com/gokarna_realty/',
  },
];
