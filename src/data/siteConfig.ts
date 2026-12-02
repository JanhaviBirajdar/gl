/**
 * Gokarna Realty — Central Business & Contact Configuration
 *
 * Replace the placeholder phone/WhatsApp/email values below with your
 * verified business contact details to update all CTAs across the site.
 */

export const SITE_CONFIG = {
  brandName: 'Gokarna Realty',
  tagline: 'Find Your Land. Build Your Future.',
  region: 'Pune, Maharashtra',
  instagramHandle: '@gokarna_realty',
  instagramUrl: 'https://www.instagram.com/gokarna_realty/',

  // Replace with the official Gokarna Realty 10-digit Indian mobile number (with country code 91, no '+' or spaces)
  whatsappNumber: '919000000000',
  isContactPlaceholder: true,

  // Display phone number shown in Contact & Footer
  displayPhone: '+91 90000 00000 (Update Business Number)',
  telHref: 'tel:+919000000000',

  // Business email & Pune office presence
  email: 'enquiries@gokarnarealty.com',
  officeLocation: 'Pune, Maharashtra, India',
  officeHours: 'Mon – Sun · 9:30 AM – 7:00 PM IST',
} as const;

/**
 * Generates a pre-filled WhatsApp enquiry URL for any CTA across the website.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello Gokarna Realty, I would like to enquire about land and plot opportunities in Pune.';
  const text = encodeURIComponent(customMessage ?? defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
