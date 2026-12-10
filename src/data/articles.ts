export interface Article {
  id: string;
  title: string;
  slug: string;
  category: 'Buying Guides' | 'Product Care' | 'Industry Trends' | 'Company News';
  excerpt: string;
  content: string;
  coverImage: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  tags: string[];
  metaTitle?: string;
  metaDescription?: string;
  featured?: boolean;
}

export const articles: Article[] = [
  {
    id: 'art-01',
    title: 'Choosing the Right Material for Tactical, Work & Motorsport Gloves',
    slug: 'choosing-material-tactical-work-motorsport-gloves',
    category: 'Buying Guides',
    featured: true,
    excerpt: 'A practical buyer guide to Cabretta leather, split cowhide, goat leather, Kevlar® linings, and Nomex® aramid across sports, industrial, and racing gloves.',
    coverImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200',
    readTime: '5 min read',
    author: {
      name: 'Safety Line Production Team',
      role: 'Sialkot Manufacturing Complex',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200'
    },
    publishedAt: 'March 14, 2026',
    tags: ['Protective Gloves', 'Cabretta Leather', 'Kevlar Lining', 'Material Guide'],
    metaTitle: 'Choosing Glove Materials for Tactical, Work & Sport | Safety Line',
    metaDescription: 'Compare leather grades, cut-resistant linings, and fire-retardant aramid fabrics for tactical, work, golf, and racing gloves.',
    content: `
## Matching Hide & Fiber to the Application

Selecting the proper palm and backhand construction determines grip reliability, dexterity, and lifespan under working loads.

1. **AAA Cabretta Leather (Golf):** Ultra-supple thin leather offering responsive club feedback and breathable micro-perforation support.
2. **Goat & Split Cowhide Leather (Tactical & Work):** High abrasion resistance and tear strength for law enforcement, rigging, and job-site handling.
3. **Nomex® Aramid & Suede (Car Racing):** Heat- and flame-resistant knit backing paired with reverse-stitched steering wheel grip surfaces.
4. **Kevlar® & Silicone Hex Palm (Fishing & Mechanics):** Cut and puncture protection combined with high-traction wet or oily surface grip.

---

## Key Construction Details

* **Press Cutting:** Uniform die-cut patterns maintain consistent sizing across production batches.
* **Reinforced Stress Seams:** Double-needle stitching along the thumb saddle and palm heel extends wear life under tension.
* **Custom Branding:** Embossed wrist tabs, woven labels, embroidery, and private-label header cards or blister packaging can be tailored per order.
`
  },
  {
    id: 'art-02',
    title: 'Fabric Weights & Blends for GymWear, Hoodies & Tracksuits',
    slug: 'fabric-weights-blends-gymwear-hoodies-tracksuits',
    category: 'Buying Guides',
    featured: false,
    excerpt: 'Understanding GSM fabric weights, combed cotton-poly ratios, tricot knits, and brushed winter fleece for teamwear and private-label activewear lines.',
    coverImage: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=1200',
    readTime: '4 min read',
    author: {
      name: 'Safety Line Apparel Desk',
      role: 'Garments & Activewear Unit',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200'
    },
    publishedAt: 'March 02, 2026',
    tags: ['Activewear Fabrics', 'GSM Guide', 'Hoodies & Tracksuits', 'Private Label'],
    metaTitle: 'Fabric Weights & Blends for Sportswear | Safety Line',
    metaDescription: 'Practical breakdown of GSM weights and fabric blends across gymwear, t-shirts, windbreakers, fleece hoodies, and tracksuits.',
    content: `
## Selecting GSM Weight by Garment Category

Different athletic garments balance breathability, stretch recovery, and thermal insulation through specific fabric weights:

| Category | Typical Fabric & Blend | Typical GSM |
| :--- | :--- | :--- |
| **Performance GymWear** | Polyamide / Microfiber + Spandex | 180–190 GSM |
| **Athletic T-Shirts** | Super-Combed Cotton / Poly Blend | 175 GSM |
| **Summer Tracksuits** | Breathable Poly Tricot | 180 GSM |
| **Hoodies & Winter Tracksuits** | Brushed Cotton-Poly Fleece | 290–320 GSM |

Every style can be supplied in house designs or produced under your brand label with custom printing, embroidery, and hangtags.
`
  },
  {
    id: 'art-03',
    title: 'Care & Maintenance for Leather Gloves & Technical Sportswear',
    slug: 'care-maintenance-leather-gloves-sportswear',
    category: 'Product Care',
    featured: false,
    excerpt: 'Simple storage and cleaning habits that keep leather gloves supple and preserve stretch elasticity in technical gymwear and cycling kits.',
    coverImage: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=1200',
    readTime: '4 min read',
    author: {
      name: 'Safety Line Quality Team',
      role: 'Sialkot Production Unit',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200'
    },
    publishedAt: 'February 24, 2026',
    tags: ['Glove Care', 'Activewear Care', 'Leather Maintenance'],
    metaTitle: 'Care & Maintenance for Leather Gloves & Sportswear | Safety Line',
    metaDescription: 'How to dry, clean, and store leather gloves and stretch activewear for long service life.',
    content: `
## Caring for Leather & Technical Gloves

1. **Air Dry Naturally:** After damp rounds or workouts, reshape the fingers and air dry away from direct heaters or harsh sunlight so leather stays soft.
2. **Spot Clean Only:** Wipe dirt from leather palms with a slightly damp cloth rather than soaking or machine washing.
3. **Store Flat:** Keep Cabretta golf gloves and padded training gloves flat to prevent creases.

## Caring for GymWear, Tees & Tracksuits

1. **Cold Gentle Wash:** Wash below 30°C to protect elastane recovery and printed or embroidered logos.
2. **Skip Fabric Softeners:** Waxy residues block moisture-wicking performance fibers.
3. **Line or Flat Dry:** Avoid high-heat tumble drying to prevent shrinkage and preserve zipper and seam alignment.
`
  },
  {
    id: 'art-04',
    title: 'Inside Safety Line: Sialkot Leathercraft & Custom OEM Production',
    slug: 'inside-safety-line-sialkot-oem-production',
    category: 'Company News',
    featured: false,
    excerpt: 'How our family-owned Sialkot manufacturing unit combines 90 full-time craftsmen, 70 stitching machines, and press cutting for global private-label orders.',
    coverImage: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=1200',
    readTime: '3 min read',
    author: {
      name: 'Safety Line Management',
      role: 'Sialkot, Pakistan',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200'
    },
    publishedAt: 'January 10, 2026',
    tags: ['Company Profile', 'Sialkot Manufacturing', 'OEM & Private Label'],
    metaTitle: 'Safety Line Sialkot Manufacturing & OEM Production',
    metaDescription: 'Overview of Safety Line Industries in Sialkot, Pakistan: 90 craftsmen, 70 stitching machines, press cutting, and private-label glove and garment exports.',
    content: `
## Family-Owned Manufacturing Since 2008

Operating out of Sialkot, Pakistan, Safety Line manufactures and exports safety protective gloves in all sorts alongside sportswear and garments for international buyers.

### In-House Production Capabilities
* **90 Full-Time Craftsmen:** Dedicated specialists in leathercraft, pattern cutting, and assembly.
* **70 Stitching Machines & Press Cutting:** In-house machinery paired with state-of-the-art press cutting for accurate product fitting.
* **Private Labeling & Packaging:** Custom brand names, logos, printing, embroidery, blister packing, header cards, and hangtags made to your specifications.

Explore our **[Gearwear](/gearwear)** and **[Accessories](/accessories)** categories or reach out via our **[Contact Desk](/contact)** to request samples or pricing.
`
  }
];
