import { site } from '@/content/site';
import { activeCategories, menu, type MenuItem } from '@/content/menu';
import { photos } from '@/content/images';

const abs = (path: string) => new URL(path, site.url).toString();

// Only verified facts: no hours, geo, ratings or review counts until confirmed.
export function restaurantJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': abs('/#restaurant'),
    name: site.name,
    url: abs('/'),
    telephone: site.phone,
    ...(site.email ? { email: site.email } : {}),
    image: [abs(photos.chilliOilGarlic.src), abs(photos.alfredo.src), abs(photos.tiramisu.src)],
    logo: abs('/images/logo.png'),
    priceRange: site.priceRange,
    servesCuisine: ['Vegan', 'Plant-based', 'Dairy-free'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: `${site.address.locality}, ${site.address.city}`,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    ...(site.geo ? { geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng } } : {}),
    hasMenu: abs('/menu'),
    sameAs: [site.links.instagram, site.links.zomato],
  };
}

const offer = (m: MenuItem) =>
  m.price === null ? {} : { offers: { '@type': 'Offer', price: m.price, priceCurrency: 'INR' } };

const menuItemLd = (m: MenuItem) => ({
  '@type': 'MenuItem',
  name: m.name,
  url: abs(`/menu/${m.id}`),
  ...(m.description ? { description: m.description } : {}),
  ...(m.image ? { image: abs(m.image.src) } : {}),
  suitableForDiet: 'https://schema.org/VeganDiet',
  ...offer(m),
});

export function menuJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `${site.name} menu`,
    url: abs('/menu'),
    inLanguage: 'en-IN',
    hasMenuSection: activeCategories.map((c) => ({
      '@type': 'MenuSection',
      name: c.name,
      hasMenuItem: menu.filter((m) => m.category === c.id).map(menuItemLd),
    })),
  };
}

export function menuItemJsonLd(m: MenuItem) {
  return { '@context': 'https://schema.org', ...menuItemLd(m) };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export const serializeJsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
