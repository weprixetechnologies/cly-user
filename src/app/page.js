import Slider from "@/components/slider";
import CategoriesCom from "@/components/ui/categories-com";
import Headings from "@/components/ui/headings";
import Image from "next/image";
import aboutbanner from '../../public/ibs.jpg'
import ProductGridHome from "@/components/products/productGridHome";
import VisitorTracker from "@/components/visitor-tracker";
import FeaturedProducts from "@/components/products/FeaturedProducts";
import SiteReviewsSection from "@/components/site-reviews/SiteReviewsSection";
import TrustedBySection from "@/components/trusted-by/TrustedBySection";


export const revalidate = 3600; // ISR: revalidate every 60 seconds

export const metadata = {
  title: 'Wholesale Stationery Suppliers in India | Cursive Letters',
  description: 'Find wholesale stationery suppliers in India at Cursive Letters. Explore imported and fancy stationery, bulk products for retailers, resellers and online sellers.',
  alternates: {
    canonical: 'https://cursiveletters.in/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    title: 'Stationery Wholesaler in India | Cursive Letters',
    description: 'Explore premium stationery, creative accessories and everyday utility products at Cursive Letters.',
    url: 'https://cursiveletters.in/',
    siteName: 'Cursive Letters',
  },
};

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Cursive Letters',
  url: 'https://cursiveletters.in/',
  logo: 'https://cursiveletters.in/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flogo.b10937b4.png&w=384&q=75',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '9958966630',
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: ['en', 'Hindi'],
  },
  sameAs: [
    'https://www.facebook.com/cursivelettersly',
    'https://www.instagram.com/cursive_letters_ly/',
  ],
};

async function fetchSliders() {
  const baseUrl = 'https://api.cursiveletters.in/api';
  const [desktopRes, mobileRes] = await Promise.all([
    fetch(`${baseUrl}/sliders/desktop`, { cache: 'no-store' }),
    fetch(`${baseUrl}/sliders/mobile`, { cache: 'no-store' }),
  ]);

  if (!desktopRes.ok || !mobileRes.ok) {
    return { desktop: [], mobile: [] };
  }

  const desktopJson = await desktopRes.json();
  const mobileJson = await mobileRes.json();
  console.log(desktopJson, mobileJson);

  return {
    desktop: desktopJson?.data || [],
    mobile: mobileJson?.data || [],
  };
}

async function fetchCategories() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE || 'https://api.cursiveletters.in/api';
  try {
    const res = await fetch(`${baseUrl}/categories`, { next: { revalidate: 1 } });
    if (!res.ok) return [];
    const json = await res.json();
    console.log(json.categories);

    return json?.categories || [];
  } catch (_) {
    return [];
  }
}

async function fetchProducts(limit = 50, maxTotal = 100, outOfStock = false) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE || 'https://api.cursiveletters.in/api';
  try {
    const url = new URL(`${baseUrl}/products/list`);
    url.searchParams.set('page', '1');
    url.searchParams.set('limit', String(limit));
    url.searchParams.set('status', 'active');
    url.searchParams.set('outOfStock', String(outOfStock));

    const res = await fetch(url.toString(), { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const json = await res.json();
    const products = json?.data?.products || [];

    // Limit to maxTotal if specified
    return typeof maxTotal === 'number' ? products.slice(0, maxTotal) : products;
  } catch (_) {
    return [];
  }
}

async function fetchFeaturedProducts(limit = 20) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE || 'https://api.cursiveletters.in/api';
  try {
    const url = new URL(`${baseUrl}/products/featured`);
    url.searchParams.set('limit', String(limit));
    // console.log('fetching featured products', url.toString());

    const res = await fetch(url.toString(), { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch (_) {
    return [];
  }
}

async function fetchHomepageVideos(limit = 12) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE || 'https://api.cursiveletters.in/api';
  try {
    const url = new URL(`${baseUrl}/videos`);
    url.searchParams.set('limit', String(limit));

    const res = await fetch(url.toString(), { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch (_) {
    return [];
  }
}

async function fetchTrustedLogos() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE || 'https://api.cursiveletters.in/api';
  try {
    const res = await fetch(`${baseUrl}/trusted-logos`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data || [];
  } catch (_) {
    return [];
  }
}

export default async function Home() {
  const [sliderData, categories, products, featuredProducts, homepageVideos, trustedLogos] = await Promise.all([
    fetchSliders(),
    fetchCategories(),
    fetchProducts(50, 100, true),
    fetchFeaturedProducts(20),
    fetchHomepageVideos(12),
    fetchTrustedLogos(),
  ]);
  const { desktop, mobile } = sliderData;

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <VisitorTracker />
      <Slider desktopImages={desktop.map(d => d.imgUrl)} mobileImages={mobile.map(m => m.imgUrl)} />

      {/* Below Banner Intro Section */}
      <section className="md:px-15 px-4 mt-8 mb-4">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Wholesale Stationery Suppliers in India
          </h1>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed">
            Cursive Letters is an importer and wholesaler of a wide range of stationery products, creative accessories and everyday utility items. We offer a diverse product collection for stationery retailers, shopkeepers, resellers and online sellers looking for products to add to their business inventory.
          </p>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed">
            As wholesale stationery suppliers in India, our focus is on providing a variety of products with wholesale purchasing options. From notebooks, study notes and sticky notes to pencil boxes, washi tapes, water bottles and lunch boxes, our collection brings together products for different customer needs.
          </p>
        </div>
      </section>

      <Headings subHeading="Shop by Categories" heading="What You Need" />
      <CategoriesCom categories={categories} />

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <>
          <div className="h-7"></div>
          <Headings subHeading="Handpicked for You" heading="Featured Products" />
          <div className="md:px-15 px-4">
            <FeaturedProducts products={featuredProducts} />
          </div>
        </>
      )}

      <Headings subHeading="Picks Curating With Your Needs" heading="Arrivals That Attract" />
      <div className="h-7"></div>
      <div className="md:px-15 px-4">
        <ProductGridHome products={products} visitShop={true} />
      </div>
      {/* Homepage Reels Section */}
      {homepageVideos.length > 0 && (
        <section className="md:px-15 px-4 mt-8">
          <Headings subHeading="Curating the Best" heading="View Our Latest Videos" />
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {homepageVideos.map((video) => (
              <div
                key={video.videoID}
                className="bg-black rounded-xl overflow-hidden shadow-md flex flex-col"
              >
                <div
                  className="w-full bg-black"
                  style={{ aspectRatio: '9 / 16' }}
                >
                  {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                  <video
                    src={video.videoUrl}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    playsInline
                  />
                </div>
                {video.title && (
                  <div className="p-2">
                    <p className="text-xs font-medium text-gray-800 truncate">
                      {video.title}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
      {/* Wholesale SEO Content & FAQs above Customer Reviews */}
      <section className="md:px-15 px-4 mt-14">
        <div className="max-w-6xl mx-auto space-y-8 text-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-2">
              <h2 className="text-lg font-semibold text-gray-900">Imported Stationery Wholesale in India</h2>
              <p className="text-sm leading-relaxed">
                Explore a variety of imported stationery and creative products at Cursive Letters. Our collection includes attractive stationery items, writing essentials, decorative accessories and useful everyday products.
              </p>
              <p className="text-sm leading-relaxed">
                Whether you run a stationery shop or sell products through an online marketplace, you can explore different product options for your business. We regularly showcase products across categories such as notebooks, stamps, washi tapes, pens, erasers, pouches and other creative accessories.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-2">
              <h2 className="text-lg font-semibold text-gray-900">Bulk Stationery Suppliers for Retailers and Shopkeepers</h2>
              <p className="text-sm leading-relaxed">
                Finding the right products for your store is important for running a retail business. Cursive Letters offers wholesale purchasing options for retailers and shopkeepers looking to source stationery and related products in bulk.
              </p>
              <p className="text-sm leading-relaxed">
                Our product listings display pricing and minimum order quantities, helping buyers understand the purchasing requirements before placing an order. You can browse available products, compare options and select items according to your shop&apos;s requirements.
              </p>
              <p className="text-sm leading-relaxed">
                Whether you operate a stationery store, gift shop or general retail business, explore our collection to find products suitable for your customers.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-2">
              <h2 className="text-lg font-semibold text-gray-900">Wholesale Products for Online Sellers and Resellers</h2>
              <p className="text-sm leading-relaxed">
                If you sell products through Amazon, Flipkart, Meesho or your own online store, sourcing the right products is an important part of your business.
              </p>
              <p className="text-sm leading-relaxed">
                Cursive Letters provides a range of stationery, creative accessories and utility products that online sellers and resellers can explore for their product inventory.
              </p>
              <p className="text-sm leading-relaxed">
                From attractive pencil boxes and stationery accessories to water bottles, lunch boxes, pouches and decorative items, our catalogue offers different product options for online businesses. Check individual product details and minimum order quantities before purchasing.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-2">
              <h2 className="text-lg font-semibold text-gray-900">Fancy Stationery Wholesale Suppliers</h2>
              <p className="text-sm leading-relaxed">
                Fancy stationery and creative accessories can add variety to a retail product collection. At Cursive Letters, you can explore products such as washi tapes, colourful study notes, sticky notes, stamps, creative pens, erasers, notebooks and other stationery accessories.
              </p>
              <p className="text-sm leading-relaxed">
                Our collection also includes products such as squishy toys, candles, pouches and other everyday accessories. Browse the available categories to discover products that match your business requirements.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-2">
              <h2 className="text-lg font-semibold text-gray-900">Why Explore Cursive Letters for Wholesale Purchasing?</h2>
              <ul className="text-sm space-y-1.5 list-disc list-inside">
                <li><strong>Wide Product Collection:</strong> Explore stationery, creative accessories and selected utility products in one place.</li>
                <li><strong>Wholesale Purchasing:</strong> Product listings include wholesale prices and minimum order quantities.</li>
                <li><strong>Multiple Product Categories:</strong> Browse products suitable for stationery shops, gift shops and online sellers.</li>
                <li><strong>Easy Product Browsing:</strong> Explore product details and available options through our online catalogue.</li>
                <li><strong>Bulk Order Assistance:</strong> Contact our team for enquiries about bulk purchases and product availability.</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-2">
              <h2 className="text-lg font-semibold text-gray-900">Start Exploring Wholesale Products</h2>
              <p className="text-sm leading-relaxed">
                Looking for stationery and creative products for your retail or online business? Explore the Cursive Letters catalogue to find products that suit your requirements.
              </p>
              <p className="text-sm leading-relaxed">
                Browse our product categories, check minimum order quantities and get in touch with our team for bulk order enquiries.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-4">
            <h3 className="text-xl font-semibold text-gray-900">Frequently Asked Questions (FAQs)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-gray-900">1. Where can I find wholesale stationery suppliers in India?</p>
                <p className="mt-1">Cursive Letters is an importer and wholesaler offering a wide range of stationery products, creative accessories and utility items. Retailers, shopkeepers and resellers can explore our online catalogue and contact us for wholesale purchasing enquiries.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">2. Do you provide imported stationery wholesale in India?</p>
                <p className="mt-1">Yes, Cursive Letters offers a collection of imported stationery and creative products. You can explore products such as notebooks, washi tapes, sticky notes, stamps, pens and other stationery accessories through our website.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">3. Do you offer bulk stationery supplies for retailers and shopkeepers?</p>
                <p className="mt-1">Yes, our website offers wholesale purchasing options for retailers and shopkeepers. Each product listing provides relevant pricing and minimum order quantity (MOQ) details. You can check individual product requirements before placing a bulk order.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">4. Are your wholesale products suitable for online sellers?</p>
                <p className="mt-1">Yes, online sellers and resellers can explore our range of stationery, creative accessories and utility products for their online businesses. You can browse our catalogue and select products according to your business requirements.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">5. Where can I find fancy stationery wholesale suppliers in India?</p>
                <p className="mt-1">You can explore the Cursive Letters collection for fancy stationery and creative accessories, including washi tapes, colourful notes, decorative stamps, creative pens, erasers and notebooks.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">6. What types of wholesale products are available at Cursive Letters?</p>
                <p className="mt-1">Our catalogue includes stationery products, notebooks, study notes, sticky notes, pencil boxes, washi tapes, stamps, water bottles, lunch boxes, pouches, squishy toys, candles and other accessories. Product availability may vary.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900">7. How can I check the minimum order quantity for wholesale products?</p>
                <p className="mt-1">You can visit individual product pages on our website to check the minimum order quantity (MOQ), pricing and other product details before making a purchase.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Website / experience reviews */}
      <SiteReviewsSection />

      {/* Trusted By Carousel Section */}
      <TrustedBySection logos={trustedLogos} />

      <Image src={aboutbanner} alt="aboutbanner" width={0} height={0} sizes="100vw" style={{ width: '100%', height: 'auto' }} />
    </div>
  );
}
