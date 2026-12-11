import { useState, useEffect, lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import PortalLanding from './components/PortalLanding';
import SEO from './components/SEO';
import { usePath, Link } from './lib/router';
import { Product, Settings } from './types';
import { products as defaultProducts, settings as defaultSettings } from './data';
import { getGearwearWindowBySlug } from './data/gearwearWindows';
import { getAccessoriesWindowBySlug } from './data/accessoriesWindows';
import { Award, ArrowRight } from 'lucide-react';

const CategoryHub = lazy(() => import('./components/CategoryHub'));
const GearwearWindowPage = lazy(() => import('./components/GearwearWindowPage'));
const AccessoriesWindowPage = lazy(() => import('./components/AccessoriesWindowPage'));
const ProductDetails = lazy(() => import('./components/ProductDetails'));
const BlogList = lazy(() => import('./components/BlogList'));
const BlogDetails = lazy(() => import('./components/BlogDetails'));
const AboutUs = lazy(() => import('./components/AboutUs'));
const ContactUs = lazy(() => import('./components/ContactUs'));

const LOCAL_STORAGE_PRODUCTS_KEY = 'safetyline_catalogue_v34';

export default function App() {
  const currentPath = usePath();

  // Primary data initialized with local storage persistence fallback
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      // Clear legacy storage keys that may have cached previous products
      localStorage.removeItem('safetyline_catalogue_v33');
      localStorage.removeItem('safetyline_catalogue_v32');
      localStorage.removeItem('safetyline_catalogue_v31');
      localStorage.removeItem('safetyline_catalogue_v30');
      localStorage.removeItem('safetyline_catalogue_v29');
      localStorage.removeItem('safetyline_catalogue_v28');
      localStorage.removeItem('safetyline_catalogue_v27');
      localStorage.removeItem('safetyline_catalogue_v26');
      localStorage.removeItem('safetyline_catalogue_v25');
      localStorage.removeItem('safetyline_catalogue_v24');
      localStorage.removeItem('safetyline_catalogue_v23');
      localStorage.removeItem('safetyline_catalogue_v22');
      localStorage.removeItem('safetyline_catalogue_v21');
      localStorage.removeItem('safetyline_catalogue_v20');
      localStorage.removeItem('safetyline_catalogue_v19');
      localStorage.removeItem('safetyline_catalogue_v18');
      localStorage.removeItem('safetyline_catalogue_v17');
      localStorage.removeItem('safetyline_catalogue_v16');
      localStorage.removeItem('safetyline_catalogue_v15');
      localStorage.removeItem('safetyline_catalogue_v14');
      localStorage.removeItem('safetyline_catalogue_v13');
      localStorage.removeItem('safetyline_catalogue_v12');
      localStorage.removeItem('safetyline_catalogue_v11');
      localStorage.removeItem('safetyline_catalogue_v10');
      localStorage.removeItem('safetyline_catalogue_v9');
      localStorage.removeItem('safetyline_catalogue_v8');
      localStorage.removeItem('safetyline_catalogue_v7');
      localStorage.removeItem('safetyline_catalogue_v6');
      localStorage.removeItem('safetyline_catalogue_v5');
      localStorage.removeItem('safetyline_catalogue_v4');
      localStorage.removeItem('safetyline_catalogue_v3');
      localStorage.removeItem('safetyline_catalogue_v2');
      localStorage.removeItem('safetyline_catalogue_v1');
      const saved = localStorage.getItem(LOCAL_STORAGE_PRODUCTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const cleaned = parsed.filter((p: Product) =>
            !p.isListingSlot &&
            !p.coverImage?.includes('unsplash') &&
            !p.coverImage?.includes('LISTING WINDOW') &&
            !p.id.startsWith('prod-gw-d1211') &&
            !p.id.startsWith('prod-hs-') &&
            !['prod-apx-01', 'prod-znt-02', 'prod-chr-03', 'prod-str-04', 'prod-vng-05', 'prod-ttn-06', 'prod-end-07', 'prod-hys-08', 'prod-vel-05', 'prod-mer-06'].includes(p.id)
          );
          if (cleaned.length > 0) return cleaned;
        }
      }
    } catch (err) {
      console.warn('Using default products due to storage parse issue', err);
    }
    return defaultProducts;
  });
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  // Handlers for dynamic listing windows and product customization
  const handleUpdateProduct = (updatedProd: Product) => {
    setProducts(prev => {
      const next = prev.map(p => p.id === updatedProd.id ? updatedProd : p);
      try {
        localStorage.setItem(LOCAL_STORAGE_PRODUCTS_KEY, JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save to local storage', e);
      }
      return next;
    });
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts(prev => {
      const next = [newProd, ...prev];
      try {
        localStorage.setItem(LOCAL_STORAGE_PRODUCTS_KEY, JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save to local storage', e);
      }
      return next;
    });
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => {
      const next = prev.filter(p => p.id !== productId);
      try {
        localStorage.setItem(LOCAL_STORAGE_PRODUCTS_KEY, JSON.stringify(next));
      } catch (e) {
        console.warn('Failed to save to local storage', e);
      }
      return next;
    });
  };

  // Sync with API if running in full stack mode, else seamlessly uses local data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, setRes] = await Promise.all([
          fetch('/api/products').catch(() => null),
          fetch('/api/settings').catch(() => null)
        ]);

        if (prodRes && prodRes.ok) {
          const p = await prodRes.json();
          if (Array.isArray(p) && p.length > 0) {
            const validRemote = p.filter((item: Product) =>
              !item.isListingSlot &&
              !item.coverImage?.includes('unsplash') &&
              !['prod-apx-01', 'prod-znt-02', 'prod-chr-03', 'prod-str-04', 'prod-vng-05', 'prod-ttn-06', 'prod-end-07', 'prod-hys-08', 'prod-vel-05', 'prod-mer-06'].includes(item.id)
            );
            if (validRemote.length > 0) {
              setProducts(validRemote);
              try {
                localStorage.setItem(LOCAL_STORAGE_PRODUCTS_KEY, JSON.stringify(validRemote));
              } catch (e) {}
            }
          }
        }
        if (setRes && setRes.ok) {
          const s = await setRes.json();
          if (s && s.companyName) setSettings(s);
        }
      } catch (err) {
        // Safe fallback to static dataset
      }
    };

    fetchData();
  }, []);

  // Back to top on path change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentPath]);

  // Routing render block with path normalization and direct alias routing
  const renderView = () => {
    const cleanPath = currentPath.replace(/\/+$/, '').toLowerCase() || '/';

    // 1. Root Gateway Portal (Landing page showing official emblem and division selector)
    if (cleanPath === '/' || cleanPath === '') {
      return <PortalLanding />;
    }

    // 2. Dedicated Gearwear Division Page (Athletic Knits, Technical Outerwear, Specs)
    if (
      cleanPath === '/gearwear' || 
      cleanPath === '/products/gearwear' || 
      cleanPath === '/catalog/gearwear' || 
      cleanPath === '/sportswear' || 
      cleanPath === '/apparel'
    ) {
      return (
        <CategoryHub 
          categorySlug="gearwear" 
          products={products} 
          settings={settings} 
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      );
    }

    // 2b. Dedicated Gearwear Production Windows
    let windowSlugMatch: string | null = null;
    if (cleanPath.startsWith('/gearwear/')) {
      windowSlugMatch = cleanPath.substring('/gearwear/'.length);
    } else if (cleanPath === '/golf-gloves' || cleanPath === '/products/golf-gloves') {
      windowSlugMatch = 'golf-gloves';
    } else if (cleanPath === '/fishing-apparel' || cleanPath === '/products/fishing-apparel' || cleanPath === '/fish-gloves' || cleanPath === '/fishing-gloves' || cleanPath === '/products/fish-gloves') {
      windowSlugMatch = 'fishing-apparel';
    } else if (cleanPath === '/work-gloves' || cleanPath === '/products/work-gloves') {
      windowSlugMatch = 'work-gloves';
    } else if (cleanPath === '/mechanics-gloves' || cleanPath === '/mechanic-gloves' || cleanPath === '/products/mechanics-gloves') {
      windowSlugMatch = 'mechanics-gloves';
    } else if (
      cleanPath === '/tactical-police-gloves' || 
      cleanPath === '/police-gloves' || 
      cleanPath === '/tactical-gloves' || 
      cleanPath === '/products/tactical-gloves'
    ) {
      windowSlugMatch = 'tactical-police-gloves';
    } else if (
      cleanPath === '/motorcars-gloves' || 
      cleanPath === '/car-racing' || 
      cleanPath === '/motorsport' || 
      cleanPath === '/racing' ||
      cleanPath === '/products/motorcars-gloves'
    ) {
      windowSlugMatch = 'motorcars-gloves';
    } else if (cleanPath === '/cycling-gloves' || cleanPath === '/products/cycling-gloves') {
      windowSlugMatch = 'cycling-gloves';
    } else if (
      cleanPath === '/road-cycling-apparel' || 
      cleanPath === '/road-cycling' || 
      cleanPath === '/cycling' || 
      cleanPath === '/cycling-apparel'
    ) {
      windowSlugMatch = 'road-cycling-apparel';
    } else if (cleanPath === '/weight-lifting' || cleanPath === '/weightlifting' || cleanPath === '/lifting') {
      windowSlugMatch = 'weight-lifting';
    }

    if (windowSlugMatch) {
      const targetWindow = getGearwearWindowBySlug(windowSlugMatch);
      if (targetWindow) {
        return (
          <GearwearWindowPage 
            window={targetWindow}
            products={products}
            settings={settings}
          />
        );
      }
    }

    // 3. Dedicated Accessories Division Page (Technical Accessories, Compression Sleeves, Legwear)
    if (
      cleanPath === '/accessories' || 
      cleanPath === '/hosiery' || 
      cleanPath === '/products/accessories' || 
      cleanPath === '/products/hosiery' || 
      cleanPath === '/catalog/accessories' ||
      cleanPath === '/catalog/hosiery'
    ) {
      return (
        <CategoryHub 
          categorySlug="accessories" 
          products={products} 
          settings={settings} 
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      );
    }

    // 3b. Dedicated Accessories Production Windows: GymWear, T-shirts, Jackets, Hoodies, Tracksuit
    let accWindowSlugMatch: string | null = null;
    if (cleanPath.startsWith('/accessories/')) {
      accWindowSlugMatch = cleanPath.substring('/accessories/'.length);
    } else if (cleanPath === '/gymwear' || cleanPath === '/gym-wear') {
      accWindowSlugMatch = 'gymwear';
    } else if (cleanPath === '/t-shirts' || cleanPath === '/tshirts' || cleanPath === '/t-shirt') {
      accWindowSlugMatch = 't-shirts';
    } else if (cleanPath === '/jackets' || cleanPath === '/jacket') {
      accWindowSlugMatch = 'jackets';
    } else if (cleanPath === '/hoodies' || cleanPath === '/hoodie') {
      accWindowSlugMatch = 'hoodies';
    } else if (cleanPath === '/tracksuits' || cleanPath === '/tracksuit' || cleanPath === '/track-suit' || cleanPath === '/track-suits') {
      accWindowSlugMatch = 'tracksuits';
    } else if (cleanPath === '/fitness-apparel' || cleanPath === '/fitness-wear' || cleanPath === '/fitness-clothing' || cleanPath === '/fitness') {
      accWindowSlugMatch = 'fitness-apparel';
    }

    if (accWindowSlugMatch) {
      const targetWindow = getAccessoriesWindowBySlug(accWindowSlugMatch);
      if (targetWindow) {
        return (
          <AccessoriesWindowPage 
            window={targetWindow}
            products={products}
            settings={settings}
          />
        );
      }
    }

    // 4. Product details dynamic page
    if (cleanPath.startsWith('/product/')) {
      const slug = cleanPath.substring('/product/'.length);
      return (
        <ProductDetails 
          slug={slug} 
          products={products} 
          onUpdateProduct={handleUpdateProduct}
        />
      );
    }

    // 5. Individual Blog Post
    if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.substring('/blog/'.length);
      return <BlogDetails slug={slug} />;
    }

    // 6. Corporate About Us Page
    if (cleanPath === '/about' || cleanPath === '/about-us') {
      return <AboutUs settings={settings} />;
    }

    // 7. Contact & Wholesale Inquiry Desk
    if (cleanPath === '/contact' || cleanPath === '/contact-us' || cleanPath === '/inquiry') {
      return <ContactUs settings={settings} />;
    }

    // 8. Knowledge Base & Blog Hub
    if (cleanPath === '/blog' || cleanPath === '/guides') {
      return <BlogList />;
    }

    // 404 Fallback
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFCFB] text-center px-4 pt-32 text-[#1A1A1A]">
        <SEO
          title="Page Not Found | Safety Line"
          description="The requested page could not be located on Safety Line."
          noindex={true}
        />
        <div className="w-16 h-16 bg-[#0B3D3B] rounded-2xl flex items-center justify-center shadow-xl mb-6">
          <Award className="w-8 h-8 text-[#FF5A36]" />
        </div>
        <h1 className="font-display text-2xl font-extrabold text-[#0B3D3B] tracking-tight">404 - Coordinate Not Found</h1>
        <p className="text-slate-500 font-normal text-sm max-w-sm mt-2">
          The requested coordinate lies outside Safety Line's digital catalogue routes.
        </p>
        <Link
          to="/"
          className="mt-6 bg-[#0B3D3B] hover:bg-[#072725] text-white px-8 py-3.5 rounded-xl text-xs font-bold tracking-widest uppercase transition-all shadow-md shadow-[#0B3D3B]/20 inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Return to Division Selector</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  };

  return (
    <div id="application-container" className="flex flex-col min-h-screen bg-[#FAFCFB] text-[#1A1A1A] font-sans relative">
      <main className="flex-grow">
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#FAFCFB] flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-[#0B3D3B]/20 border-t-[#FF5A36] animate-spin" />
            </div>
          }
        >
          {renderView()}
        </Suspense>
      </main>
      <Analytics />
    </div>
  );
}
