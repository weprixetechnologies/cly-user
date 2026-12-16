import { cache } from 'react';
import ProductDetailClient from './ProductDetailClient';

export const dynamic = 'force-dynamic';

const VALID_OG_TYPES = new Set([
    'website',
    'article',
    'book',
    'profile',
    'music.song',
    'music.album',
    'music.playlist',
    'music.radio_station',
    'video.movie',
    'video.episode',
    'video.tv_show',
    'video.other',
]);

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

function safeUrl(rawUrl, siteUrl, fallbackUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return fallbackUrl;
    const trimmed = rawUrl.trim();
    if (!trimmed) return fallbackUrl;
    try {
        const parsed = new URL(trimmed, siteUrl);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
            return parsed.toString();
        }
        return fallbackUrl;
    } catch (_) {
        return fallbackUrl;
    }
}

function normalizeCanonical(canonicalUrl, siteUrl, fallbackUrl) {
    if (!canonicalUrl || typeof canonicalUrl !== 'string') return fallbackUrl;
    const trimmed = canonicalUrl.trim();
    if (!trimmed) return fallbackUrl;
    const match = trimmed.match(/href=["']([^"']+)["']/i);
    const candidate = match ? match[1].trim() : trimmed;
    return safeUrl(candidate, siteUrl, fallbackUrl);
}

function decodeHtmlEntities(str) {
    return str
        .replace(/&amp;/gi, '&')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;|&apos;/gi, "'")
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>');
}

function normalizeOgType(typeVal) {
    if (!typeVal || typeof typeVal !== 'string') return 'website';
    const normalized = typeVal.trim().toLowerCase();
    return VALID_OG_TYPES.has(normalized) ? normalized : 'website';
}

function parseOgCode(ogCode, defaults, siteUrl) {
    const og = {
        type: 'website',
        title: defaults.title,
        description: defaults.description,
        url: defaults.url,
        siteName: 'Cursive Letters Ly',
        images: defaults.image ? [{ url: defaults.image }] : undefined,
    };

    if (!ogCode || typeof ogCode !== 'string' || !ogCode.trim()) {
        return og;
    }

    const trimmed = ogCode.trim();

    // Support JSON object format
    if (trimmed.startsWith('{')) {
        try {
            const parsed = JSON.parse(trimmed);
            if (parsed.title) og.title = String(parsed.title);
            if (parsed.description) og.description = String(parsed.description);
            if (parsed.url) og.url = safeUrl(String(parsed.url), siteUrl, defaults.url);
            if (parsed.type) og.type = normalizeOgType(String(parsed.type));
            if (parsed.siteName || parsed.site_name) {
                og.siteName = String(parsed.siteName || parsed.site_name);
            }
            if (parsed.image) {
                const imgUrl = safeUrl(String(parsed.image), siteUrl, defaults.image);
                if (imgUrl) og.images = [{ url: imgUrl }];
            }
            if (Array.isArray(parsed.images) && parsed.images.length > 0) {
                const mapped = parsed.images
                    .map((img) => {
                        const raw = typeof img === 'string' ? img : img?.url;
                        const resolved = safeUrl(raw, siteUrl, null);
                        return resolved ? { url: resolved } : null;
                    })
                    .filter(Boolean);
                if (mapped.length > 0) og.images = mapped;
            }
            return og;
        } catch (_) {
            // Fall through to <meta> tag parser
        }
    }

    // Support <meta property="og:..." content="..."> HTML snippet format
    const metaTagRegex = /<meta\s+[^>]*>/gi;
    const tags = trimmed.match(metaTagRegex) || [];
    for (const tag of tags) {
        const propMatch = tag.match(/(?:property|name)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const contentMatch = tag.match(/content\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        if (!propMatch || !contentMatch) continue;

        const key = (propMatch[1] || propMatch[2] || propMatch[3] || '').toLowerCase().trim();
        const rawVal = contentMatch[1] ?? contentMatch[2] ?? contentMatch[3] ?? '';
        const val = decodeHtmlEntities(rawVal.trim());
        if (!val) continue;

        if (key === 'og:title') og.title = val;
        else if (key === 'og:description') og.description = val;
        else if (key === 'og:url') og.url = safeUrl(val, siteUrl, defaults.url);
        else if (key === 'og:type') og.type = normalizeOgType(val);
        else if (key === 'og:site_name') og.siteName = val;
        else if (key === 'og:image') {
            const imgUrl = safeUrl(val, siteUrl, defaults.image);
            if (imgUrl) og.images = [{ url: imgUrl }];
        }
    }

    return og;
}

function buildProductSchema(product, canonicalUrl) {
    if (product?.schema_markup && typeof product.schema_markup === 'string') {
        let raw = product.schema_markup.trim();
        const scriptMatch = raw.match(/^<script[^>]*>([\s\S]*?)<\/script>$/i);
        if (scriptMatch) raw = scriptMatch[1].trim();
        if (raw) {
            try {
                return JSON.parse(raw);
            } catch (_) {
                // Fall back to default Product schema if invalid JSON
            }
        }
    }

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
