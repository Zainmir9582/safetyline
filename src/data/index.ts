import { Settings, Category, Product } from '../types';
import { gearwearProducts } from './gearwearProducts';
import { hosieryProducts } from './hosieryProducts';
import { articles } from './articles';

export const categories: Category[] = [
  {
    id: 'cat-gearwear',
    name: 'Gearwear Products',
    slug: 'gearwear',
    description: 'Safety protective gloves, tactical police, mechanics, golf, fishing, motorsport racing & cycling handwear, road cycling apparel, and weightlifting gear.'
  },
  {
    id: 'cat-hosiery',
    name: 'Accessories Products',
    slug: 'accessories',
    description: 'Performance gymwear, combed cotton and technical t-shirts, weather-resistant jackets, warm-up hoodies, and dual-season tracksuits.'
  }
];

// Helper to interleave products so gearwear and accessories items appear balanced
export function interleaveProducts(a: Product[], b: Product[]): Product[] {
  const result: Product[] = [];
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i++) {
    if (i < a.length) result.push(a[i]);
    if (i < b.length) result.push(b[i]);
  }
  return result;
}

export const allProducts = interleaveProducts(gearwearProducts, hosieryProducts);
export const products = allProducts;

export const settings: Settings = {
  companyName: 'Safety Line',
  slogan: 'Leading International Manufacturers & Exporters of Safety Protective Gloves & Garments',
  aboutText: 'Family-owned business since 2008. Safety Line is a leading international manufacturer and exporter of safety protective gloves in all sorts and garments. Employing 90 experienced craftsmen and 70 stitching machines with state-of-the-art press cutting in Pakistan.',
  ownerName: 'Muhammad Mujassam Maqsood',
  ownerRole: 'Owner & Managing Director',
  contactEmail: 'info@safetyline-ind.com',
  salesEmail: 'sales@safetyline-ind.com',
  companyPersonalEmail: 'safetylineindustriesofficial@gmail.com',
  contactPhone: '+92 3040000445',
  whatsappNumber: '+923040000445',
  instagramHosiery: 'https://www.instagram.com/safetylineindustries__official/',
  instagramGearwear: 'https://www.instagram.com/safetyline_industries_official/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61590935692095',
  officeAddress: 'Safety Line Industrial Complex, Sialkot, Pakistan',
  googleMapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3365.6654140856467!2d74.5609501!3d32.4816399!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391eeb0066f0908f%3A0xe7e0d64cc78c66ef!2sSafetylineindustriesofficial!5e0!3m2!1sen!2s!4v1788349852263!5m2!1sen!2s',
  googleMapsUrl: 'https://maps.app.goo.gl/YgFYKJhcfPioRnH27',
  businessHours: 'Mon – Sat: 09:00 – 18:00 PKT (UTC+5)'
};

export const testimonials: Array<{
  id: string;
  author: string;
  role: string;
  message: string;
  rating: number;
  createdAt: string;
}> = [];

export const certifications = [
  {
    name: 'State-of-the-Art Press Cutting',
    issuer: 'Safety Line Sialkot Production Unit',
    code: 'PRESS-CUT-QA',
    description: 'Precision die and press cutting across leather and technical fabrics to deliver consistent sizing and ergonomic fit.'
  },
  {
    name: '70 Stitching Machines & 90 Craftsmen',
    issuer: 'In-House Manufacturing Facility',
    code: 'IN-HOUSE-PRO',
    description: 'Experienced full-time leather and garment craftsmen inspecting seam strength, reinforced stress points, and final finishing.'
  },
  {
    name: 'Custom OEM & Private Labeling',
    issuer: 'Brand Customization Desk',
    code: 'OEM-BRANDING',
    description: 'Custom brand names, logos, embroidery, printing, blister packing, header cards, and hangtags manufactured to buyer specifications.'
  },
  {
    name: 'Timely International Exports',
    issuer: 'Global Logistics & Dispatch',
    code: 'EXPORT-READY',
    description: 'Competitive pricing, quality workmanship, and dependable international delivery schedules for global buyers since 2008.'
  }
];

export { gearwearProducts, hosieryProducts, articles };
