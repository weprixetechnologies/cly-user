import { cache } from 'react';
import ProductDetailClient from './ProductDetailClient';
import { safeUrl, normalizeCanonical, parseOgCode, parseSchemaMarkup } from '@/utils/seoHelpers';

export const dynamic = 'force-dynamic';

const fetchProductDetail = cache(async (productID) => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'https://api.cursiveletters.in/api';
    try {
        const res = await fetch(`${apiBase}/products/${encodeURIComponent(productID)}`, {
            cache: 'no-store',
        });
        if (!res.ok) return null;
        const json = await res.json();
        return json?.data || null;
    } catch (err) {
        console.error('Error fetching product detail:', err);
        return null;
    }
});

function buildProductSchema(product, canonicalUrl) {
    const customSchema = parseSchemaMarkup(product?.schema_markup);
    if (customSchema) return customSchema;

    const name = product.seoName || product.productName || 'Product';
    const description = product.meta_description || product.description || name;
    const image = product.featuredImages || (Array.isArray(product.galleryImages) ? product.galleryImages[0] : undefined);

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name,
        description,
        sku: product.sku || undefined,
        image: image ? [image] : undefined,
        offers: {
            '@type': 'Offer',
            url: canonicalUrl,
            priceCurrency: 'INR',
            price: Number(product.productPrice || 0).toFixed(2),
            availability: Number(product.inventory || 0) > 0
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
        },
    };
}

export async function generateMetadata({ params }) {
    const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://cursiveletters.in';
    try {
        const resolvedParams = await params;
        const { productID } = resolvedParams;
        const product = await fetchProductDetail(productID);

        if (!product) {
            return {
                title: 'Product Not Found | Cursive Letters Ly',
                description: 'The requested wholesale product could not be found.',
            };
        }

        const defaultTitle = `${product.seoName || product.productName} | Cursive Letters Ly`;
        const defaultDescription =
            (product.description && product.description.trim()) ||
            `Buy ${product.productName} wholesale at Cursive Letters Ly.`;
        const defaultCanonical = `${siteUrl}/products/${product.slug || product.productID}`;
        const canonical = normalizeCanonical(product.canonical_url, siteUrl, defaultCanonical);
        const title = (product.meta_title && product.meta_title.trim()) || defaultTitle;
        const description = (product.meta_description && product.meta_description.trim()) || defaultDescription;
        const rawDefaultImage =
            product.featuredImages ||
            (Array.isArray(product.galleryImages) && product.galleryImages[0]) ||
            `${siteUrl}/logo.png`;
        const defaultImage = safeUrl(rawDefaultImage, siteUrl, `${siteUrl}/logo.png`);

        const openGraph = parseOgCode(
            product.og_code,
            {
                title,
                description,
                url: canonical,
                image: defaultImage,
            },
            siteUrl
        );

        const twitterImages = openGraph.images?.map((img) => img.url).filter(Boolean);

        return {
            title,
            description,
            alternates: {
                canonical,
            },
            robots: {
                index: true,
                follow: true,
            },
            openGraph,
            twitter: {
                card: 'summary_large_image',
                title: openGraph.title || title,
                description: openGraph.description || description,
                images: twitterImages && twitterImages.length > 0 ? twitterImages : [defaultImage],
            },
        };
    } catch (err) {
        console.error('Error generating product metadata:', err);
        return {
            title: 'Cursive Letters Ly',
            description: 'Wholesale stationery and imported products at Cursive Letters Ly.',
        };
    }
}

export default async function ProductDetailPage({ params }) {
    const resolvedParams = await params;
    const { productID } = resolvedParams;
    const product = await fetchProductDetail(productID);
    const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://cursiveletters.in';

    const defaultCanonical = product
        ? `${siteUrl}/products/${product.slug || product.productID}`
        : `${siteUrl}/products/${productID}`;
    const canonical = normalizeCanonical(product?.canonical_url, siteUrl, defaultCanonical);
    const schemaJson = product ? buildProductSchema(product, canonical) : null;

    return (
        <>
            {schemaJson && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
                />
            )}
            <ProductDetailClient productID={productID} initialProduct={product} />
        </>
    );
}
