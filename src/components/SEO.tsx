import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'product';
  schema?: any;
}

export default function SEO({
  title,
  description,
  keywords,
  image = 'https://safetyline-ind.com/safetyline_factory.jpg',
  url,
  type = 'website',
  schema
}: SEOProps) {
  const canonicalOrigin = 'https://safetyline-ind.com';
  const rawPathname = typeof window !== 'undefined' ? (window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/') : '/';
  const normalizedPath =
    rawPathname === '/hosiery' ||
    rawPathname === '/products/hosiery' ||
    rawPathname === '/catalog/hosiery' ||
    rawPathname === '/products/accessories' ||
    rawPathname === '/catalog/accessories'
      ? '/accessories'
      : rawPathname;
  const currentUrl = url || `${canonicalOrigin}${normalizedPath}`;
  const fullTitle = title 
    ? (title.includes('Safety Line') ? title : `${title} | Safety Line`)
    : 'Safety Line | Protective Gloves, Gearwear & Apparel';
  const defaultDescription = 'Safety Line manufactures and exports safety protective gloves, tactical and motorsport handwear, gymwear, t-shirts, jackets, hoodies, and tracksuits from Sialkot, Pakistan.';
  const fullDescription = description || defaultDescription;
  const defaultKeywords = 'Safety Line, Gearwear, safety protective gloves, tactical gloves, golf gloves, mechanics gloves, racing gloves, cycling gloves, gymwear, jackets, hoodies, tracksuits, Sialkot manufacturer';
  const fullKeywords = keywords || defaultKeywords;

  useEffect(() => {
    // 1. Update title
    document.title = fullTitle;

    // 2. Helper to set meta tags and canonical link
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

    // Standard Metas
    setMetaTag('name', 'description', fullDescription);
    setMetaTag('name', 'keywords', fullKeywords);
    setMetaTag('name', 'robots', 'index, follow');

    // Open Graph
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', fullDescription);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', 'Safety Line');

    // Twitter Card
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', fullDescription);
    setMetaTag('name', 'twitter:image', image);

    // 3. Dynamic JSON-LD structured data injection
    const existingScript = document.getElementById('seo-structured-data');
    if (existingScript) {
      existingScript.remove();
    }

    const defaultSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'Safety Line',
      'url': canonicalOrigin,
      'logo': `${canonicalOrigin}/safetyline_logo.png`,
      'description': defaultDescription,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Safety Line Industrial Complex',
        'addressLocality': 'Sialkot',
        'addressCountry': 'PK'
      },
      'hasMap': 'https://maps.app.goo.gl/YgFYKJhcfPioRnH27',
      'contactPoint': {
        '@type': 'ContactPoint',
        'telephone': '+92 3040000445',
        'contactType': 'customer service',
        'email': 'info@safetyline-ind.com'
      }
    };

    const finalSchema = schema || defaultSchema;

    const script = document.createElement('script');
    script.id = 'seo-structured-data';
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(finalSchema);
    document.head.appendChild(script);

    return () => {
      // Clean up dynamic schema script when unmounted
      const s = document.getElementById('seo-structured-data');
      if (s) s.remove();
    };
  }, [fullTitle, fullDescription, fullKeywords, image, currentUrl, type, schema]);

  return null;
}
