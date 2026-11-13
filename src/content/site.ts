// Business facts. Everything here is verified; unknown values are null and the
// UI hides or flags them instead of guessing. Edit this file when the
// restaurant confirms something new.

export const site = {
  name: 'The Dairy-Free Kitchen',
  shortName: 'DFK',
  category: 'Vegan Restaurant',
  // The restaurant's own words, printed on its menu card.
  tagline: '100% Plant-Based · Dairy-Free · Made with Love',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',

  address: {
    street: '104, Park Avenue, Gymkhana Road',
    locality: 'Fatehgunj',
    city: 'Vadodara',
    region: 'Gujarat',
    postalCode: '390002',
    country: 'IN',
  },

  phone: '+918320912381',
  phoneDisplay: '+91 83209 12381',
  whatsapp: '918320912381',
  email: null as string | null,

  priceRange: '₹200–₹400',
  fssai: '20726032000676',

  links: {
    zomato: 'https://www.zomato.com/vadodara/the-dairy-free-kitchen-1-fatehgunj/order',
    instagram: 'https://www.instagram.com/thedairyfreekitchen_/',
    instagramHandle: '@thedairyfreekitchen_',
  },

  // Confirmed ordering channels. Direct online payment is not live.
  ordering: { zomato: true, whatsapp: true, phone: true, direct: false },

  // Not yet confirmed by the restaurant.
  hours: null as null | { days: string; opens: string; closes: string }[],
  geo: null as null | { lat: number; lng: number },

  legal: {
    entityName: null as string | null,
    grievanceOfficer: null as string | null,
    grievanceEmail: null as string | null,
    effectiveDate: null as string | null,
  },
} as const;

export const fullAddress = [
  site.address.street,
  site.address.locality,
  site.address.city,
  `${site.address.region} ${site.address.postalCode}`,
].join(', ');

export const mapsQuery = encodeURIComponent(`${site.name}, ${fullAddress}`);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const telUrl = `tel:${site.phone}`;
