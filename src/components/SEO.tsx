import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  schema?: Record<string, any> | null;
}

export default function SEO({
  title,
  description,
  keywords,
  image = 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1200',
  url,
  type = 'website',
  schema,
}: SEOProps) {
  const currentUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const fullTitle = title
    ? `${title} | Safety Line`
    : 'Safety Line | Premium Athletic Gearwear & Luxury Fine Hosiery';
  const defaultDesc =
    'Safety Line is a master-engineered B2B digital catalogue and custom manufacturing house specializing in high-compression athletic Gearwear and luxury French/Italian-spun Hosiery.';
  const finalDesc = description || defaultDesc;
  const finalKeywords =
    keywords ||
    'Safety Line, Gearwear, fine hosiery, elite athletic clothing, compression leggings, cashmere socks, silk lace stockings, premium garments, custom apparel manufacturer, B2B digital catalogue';

  useEffect(() => {
    document.title = fullTitle;

    const setMetaTag = (attr: 'name' | 'property', key: string, value: string) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    setMetaTag('name', 'description', finalDesc);
    setMetaTag('name', 'keywords', finalKeywords);
    setMetaTag('name', 'robots', 'index, follow');

    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', finalDesc);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:url', currentUrl);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', 'Safety Line');

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', finalDesc);
    setMetaTag('name', 'twitter:image', image);

    const oldScript = document.getElementById('seo-structured-data');
    if (oldScript) oldScript.remove();

    const defaultSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Safety Line',
      url: typeof window !== 'undefined' ? window.location.origin : '',
      logo: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=200',
      description: defaultDesc,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Safety Line Industrial Complex',
        addressLocality: 'Sialkot',
        addressCountry: 'PK',
      },
      hasMap: 'https://maps.app.goo.gl/YgFYKJhcfPioRnH27',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+92 3040000445',
        contactType: 'customer service',
        email: 'info@safetyline-ind.com',
      },
    };

    const script = document.createElement('script');
    script.id = 'seo-structured-data';
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema || defaultSchema);
    document.head.appendChild(script);

    return () => {
      const cleanupScript = document.getElementById('seo-structured-data');
      if (cleanupScript) cleanupScript.remove();
    };
  }, [fullTitle, finalDesc, finalKeywords, image, currentUrl, type, schema]);

  return null;
}
