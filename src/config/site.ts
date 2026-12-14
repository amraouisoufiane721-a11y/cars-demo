/**
 * Central Brand & Configurable Demo Contact Configuration
 * ---------------------------------------------------------------------------
 * Replace these illustrative demonstration values with verified business
 * credentials before production deployment.
 */

export interface SiteContactConfig {
  isDemoPlaceholder: boolean;
  brandName: string;
  tagline: string;
  whatsappDisplay: string;
  /** E.164 digits without '+' used for wa.me inquiry links (configurable demo placeholder) */
  whatsappNumberE164: string;
  instagramHandle: string;
  instagramUrl: string;
  emailDisplay: string;
  showroomLabel: string;
  showroomAddressLine1: string;
  showroomAddressLine2: string;
  conciergeHours: string;
  demoNotice: string;
  pickupLocations: string[];
}

export const SITE_CONFIG: SiteContactConfig = {
  isDemoPlaceholder: true,
  brandName: 'LUXE DRIVE',
  tagline: 'Private Automotive Concierge & Curated Mobility',
  whatsappDisplay: '+212 600 000 000 (Demo Placeholder)',
  whatsappNumberE164: '212600000000',
  instagramHandle: '@luxedrive.demo',
  instagramUrl: 'https://instagram.com/',
  emailDisplay: 'concierge@luxedrive-demo.example',
  showroomLabel: 'Showroom & Private Handover (Demo Location)',
  showroomAddressLine1: 'Boulevard de la Corniche — Demo Pavilion',
  showroomAddressLine2: 'Casablanca · Marrakech · Rabat · Tangier',
  conciergeHours: 'Daily, 08:00 – 22:00 (Illustrative Hours)',
  demoNotice:
    'Demonstration Showcase: All vehicles, daily MAD tariffs, availability, and contact details shown on this site are illustrative examples configured for agency presentation.',
  pickupLocations: [
    'Casablanca — Private Showroom (Demo)',
    'Casablanca — Mohammed V Airport VIP Terminal',
    'Marrakech — Menara Airport / Gueliz Handover',
    'Rabat — Agdal Private Delivery',
    'Tangier — Marina Bay Handover',
  ],
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumberE164}?text=${encoded}`;
}
