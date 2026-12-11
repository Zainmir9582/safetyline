import { useEffect } from 'react';
import { CANONICAL_ORIGIN, getOrganizationSchema, toAbsoluteUrl } from '../lib/seoSchemas';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'product' | 'article';
  noindex?: boolean;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

const ROUTE_CANONICAL_ALIASES: Record<string, string> = {
  '/products/gearwear': '/gearwear',
  '/catalog/gearwear': '/gearwear',
  '/sportswear': '/gearwear',
  '/apparel': '/gearwear',

  '/hosiery': '/accessories',
  '/products/hosiery': '/accessories',
  '/catalog/hosiery': '/accessories',
  '/products/accessories': '/accessories',
  '/catalog/accessories': '/accessories',

  '/about-us': '/about',
  '/contact-us': '/contact',
  '/inquiry': '/contact',
  '/guides': '/blog',

  '/golf-gloves': '/gearwear/golf-gloves',
  '/products/golf-gloves': '/gearwear/golf-gloves',
  '/gearwear/golf': '/gearwear/golf-gloves',
  '/gearwear/golf-glove': '/gearwear/golf-gloves',

  '/fish-gloves': '/gearwear/fishing-apparel',
  '/fishing-gloves': '/gearwear/fishing-apparel',
  '/fishing-apparel': '/gearwear/fishing-apparel',
  '/products/fish-gloves': '/gearwear/fishing-apparel',
  '/products/fishing-apparel': '/gearwear/fishing-apparel',
  '/gearwear/fish': '/gearwear/fishing-apparel',
  '/gearwear/fishing': '/gearwear/fishing-apparel',
  '/gearwear/fish-gloves': '/gearwear/fishing-apparel',
  '/gearwear/fishing-gloves': '/gearwear/fishing-apparel',

  '/work-gloves': '/gearwear/work-gloves',
  '/products/work-gloves': '/gearwear/work-gloves',
  '/gearwear/work': '/gearwear/work-gloves',
  '/gearwear/working-gloves': '/gearwear/work-gloves',
  '/gearwear/work-glove': '/gearwear/work-gloves',

  '/mechanics-gloves': '/gearwear/mechanics-gloves',
  '/mechanic-gloves': '/gearwear/mechanics-gloves',
  '/products/mechanics-gloves': '/gearwear/mechanics-gloves',
  '/gearwear/mechanic': '/gearwear/mechanics-gloves',
  '/gearwear/mechanics': '/gearwear/mechanics-gloves',
  '/gearwear/mechanic-gloves': '/gearwear/mechanics-gloves',

  '/tactical-police-gloves': '/gearwear/tactical-police-gloves',
  '/police-gloves': '/gearwear/tactical-police-gloves',
  '/tactical-gloves': '/gearwear/tactical-police-gloves',
  '/products/tactical-gloves': '/gearwear/tactical-police-gloves',
  '/gearwear/tactical-police': '/gearwear/tactical-police-gloves',
  '/gearwear/police': '/gearwear/tactical-police-gloves',
  '/gearwear/tactical-gloves': '/gearwear/tactical-police-gloves',
  '/gearwear/tactical': '/gearwear/tactical-police-gloves',

  '/motorcars-gloves': '/gearwear/motorcars-gloves',
  '/car-racing': '/gearwear/motorcars-gloves',
  '/motorsport': '/gearwear/motorcars-gloves',
  '/racing': '/gearwear/motorcars-gloves',
  '/products/motorcars-gloves': '/gearwear/motorcars-gloves',
  '/gearwear/motorcar': '/gearwear/motorcars-gloves',
  '/gearwear/motorcars': '/gearwear/motorcars-gloves',
  '/gearwear/car-racing': '/gearwear/motorcars-gloves',
  '/gearwear/racing': '/gearwear/motorcars-gloves',
  '/gearwear/motorsport': '/gearwear/motorcars-gloves',

  '/cycling-gloves': '/gearwear/cycling-gloves',
  '/products/cycling-gloves': '/gearwear/cycling-gloves',
  '/gearwear/cycle-gloves': '/gearwear/cycling-gloves',
  '/gearwear/biking-gloves': '/gearwear/cycling-gloves',

  '/road-cycling-apparel': '/gearwear/road-cycling-apparel',
  '/road-cycling': '/gearwear/road-cycling-apparel',
  '/cycling': '/gearwear/road-cycling-apparel',
  '/cycling-apparel': '/gearwear/road-cycling-apparel',
  '/gearwear/cycling': '/gearwear/road-cycling-apparel',
  '/gearwear/road-cycling': '/gearwear/road-cycling-apparel',
  '/gearwear/cycling-apparel': '/gearwear/road-cycling-apparel',

  '/weight-lifting': '/gearwear/weight-lifting',
  '/weightlifting': '/gearwear/weight-lifting',
  '/lifting': '/gearwear/weight-lifting',
  '/gearwear/lifting': '/gearwear/weight-lifting',
  '/gearwear/weightlifting': '/gearwear/weight-lifting',

  '/gymwear': '/accessories/gymwear',
  '/gym-wear': '/accessories/gymwear',
  '/accessories/gym-wear': '/accessories/gymwear',

  '/t-shirts': '/accessories/t-shirts',
  '/tshirts': '/accessories/t-shirts',
  '/t-shirt': '/accessories/t-shirts',
  '/accessories/tshirts': '/accessories/t-shirts',
  '/accessories/tshirt': '/accessories/t-shirts',
  '/accessories/t-shirt': '/accessories/t-shirts',

  '/jackets': '/accessories/jackets',
  '/jacket': '/accessories/jackets',
  '/accessories/jacket': '/accessories/jackets',

  '/hoodies': '/accessories/hoodies',
  '/hoodie': '/accessories/hoodies',
  '/accessories/hoodie': '/accessories/hoodies',

  '/tracksuits': '/accessories/tracksuits',
  '/tracksuit': '/accessories/tracksuits',
  '/track-suit': '/accessories/tracksuits',
  '/track-suits': '/accessories/tracksuits',
  '/accessories/tracksuit': '/accessories/tracksuits',
  '/accessories/track-suit': '/accessories/tracksuits',
  '/accessories/track-suits': '/accessories/tracksuits',

  '/fitness-apparel': '/accessories/fitness-apparel',
  '/fitness-wear': '/accessories/fitness-apparel',
  '/fitness-clothing': '/accessories/fitness-apparel',
  '/fitness': '/accessories/fitness-apparel',
  '/accessories/fitness': '/accessories/fitness-apparel',
  '/accessories/fitness-wear': '/accessories/fitness-apparel',
  '/accessories/fitness-clothing': '/accessories/fitness-apparel',
};

export function resolveCanonicalPath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  return ROUTE_CANONICAL_ALIASES[clean] || clean;
}

export default function SEO({
  title,
  description,
  keywords,
  image = `${CANONICAL_ORIGIN}/safetyline_factory.jpg`,
  url,
  type = 'website',
  noindex = false,
  schema,
}: SEOProps) {
  const rawPathname =
    typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/' : '/';
  const normalizedPath = resolveCanonicalPath(rawPathname);
  const currentUrl = url || (normalizedPath === '/' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${normalizedPath}`);
  const absoluteImage = toAbsoluteUrl(image);

  const fullTitle = title
    ? title.includes('Safety Line')
      ? title
      : `${title} | Safety Line`
    : 'Safety Line | Workwear, Sports Gloves & Apparel Manufacturer';

  const defaultDescription =
    'Safety Line is a direct industrial workwear, protective work gloves, sports gloves, gymwear, hoodie, jacket, and tracksuit manufacturer exporting to USA, UK, and Europe.';
  const fullDescription = description || defaultDescription;
  const defaultKeywords =
    'industrial workwear manufacturer, protective work gloves, sports gloves manufacturer, cycling gloves manufacturer, golf gloves manufacturer, gymwear manufacturer, hoodie manufacturer, tracksuit manufacturer, Safety Line';
  const fullKeywords = keywords || defaultKeywords;

  const schemaKey = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    document.title = fullTitle;

    const setMetaTag = (nameAttr: string, valueAttr: string, content: string) => {
      let element = document.querySelector(`meta[${nameAttr}="${valueAttr}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, valueAttr);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    setMetaTag('name', 'description', fullDescription);
    setMetaTag('name', 'keywords', fullKeywords);
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', fullDescription);
    setMetaTag('property', 'og:image', absoluteImage);
    setMetaTag('property', 'og:image:alt', fullTitle);
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:locale', 'en_US');
    setMetaTag('property', 'og:site_name', 'Safety Line');

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', fullDescription);
    setMetaTag('name', 'twitter:image', absoluteImage);

    document.querySelectorAll('script[data-seo-ld="true"]').forEach((el) => el.remove());

    const schemasToInject = schema
      ? Array.isArray(schema)
        ? schema
        : [schema]
      : [getOrganizationSchema()];

    schemasToInject.forEach((entry, idx) => {
      if (!entry) return;
      const script = document.createElement('script');
      script.id = `seo-structured-data-${idx}`;
      script.setAttribute('data-seo-ld', 'true');
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(entry);
      document.head.appendChild(script);
    });

    return () => {
      document.querySelectorAll('script[data-seo-ld="true"]').forEach((el) => el.remove());
    };
  }, [fullTitle, fullDescription, fullKeywords, absoluteImage, currentUrl, type, noindex, schemaKey]);

  return null;
}
