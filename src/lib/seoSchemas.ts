import { settings } from '../data';

export const CANONICAL_ORIGIN = 'https://safetyline-ind.com';

export const EXPORT_MARKETS_AREA_SERVED = [
  { '@type': 'Country', name: 'United States' },
  { '@type': 'Country', name: 'United Kingdom' },
  { '@type': 'Country', name: 'Germany' },
  { '@type': 'Country', name: 'France' },
  { '@type': 'Country', name: 'Netherlands' },
  { '@type': 'Country', name: 'Italy' },
  { '@type': 'Place', name: 'Worldwide' },
];

export function toAbsoluteUrl(urlOrPath?: string): string {
  if (!urlOrPath) return `${CANONICAL_ORIGIN}/safetyline_factory.jpg`;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const clean = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${CANONICAL_ORIGIN}${clean}`;
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${CANONICAL_ORIGIN}/#organization`,
    name: 'Safety Line',
    alternateName: 'Safety Line Industries',
    url: CANONICAL_ORIGIN,
    logo: `${CANONICAL_ORIGIN}/safetyline_logo.png`,
    image: `${CANONICAL_ORIGIN}/safetyline_factory.jpg`,
    description:
      'International manufacturer and exporter of industrial workwear, protective work gloves, sports gloves, cycling gloves, golf gloves, gymwear, athletic t-shirts, jackets, hoodies, and tracksuits in Sialkot, Pakistan.',
    foundingDate: '2008',
    founder: {
      '@type': 'Person',
      name: settings.ownerName || 'Muhammad Mujassam Maqsood',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Safety Line Industrial Complex',
      addressLocality: 'Sialkot',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    areaServed: EXPORT_MARKETS_AREA_SERVED,
    hasMap: settings.googleMapsUrl,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: settings.contactPhone,
        email: settings.contactEmail,
        contactType: 'sales',
        availableLanguage: ['English'],
      },
      ...(settings.salesEmail
        ? [
            {
              '@type': 'ContactPoint',
              telephone: settings.contactPhone,
              email: settings.salesEmail,
              contactType: 'customer service',
              availableLanguage: ['English'],
            },
          ]
        : []),
    ],
    sameAs: [
      settings.instagramGearwear,
      settings.instagramHosiery,
      settings.facebookUrl,
    ].filter(Boolean),
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${CANONICAL_ORIGIN}/#website`,
    name: 'Safety Line',
    url: CANONICAL_ORIGIN,
    inLanguage: 'en',
    publisher: {
      '@id': `${CANONICAL_ORIGIN}/#organization`,
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${item.path}`,
    })),
  };
}
