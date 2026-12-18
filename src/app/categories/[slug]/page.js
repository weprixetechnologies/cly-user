import { cache } from 'react';
import CategoryProductsClient from './CategoryProductsClient';
import { safeUrl, normalizeCanonical, parseOgCode, parseSchemaMarkup } from '@/utils/seoHelpers';

export const dynamic = 'force-dynamic';

const fetchCategoryDetail = cache(async (slug) => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'https://api.cursiveletters.in/api';
    try {
        const res = await fetch(`${apiBase}/categories/${encodeURIComponent(slug)}`, {
            cache: 'no-store',
        });
        if (!res.ok) return null;
        const json = await res.json();
        return json?.category || null;
    } catch (err) {
        console.error('Error fetching category detail:', err);
        return null;
    }
});

async function fetchCategoryProducts(slug, page = 1) {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'https://api.cursiveletters.in/api';
    try {
        const res = await fetch(
            `${apiBase}/products/by-category/${encodeURIComponent(slug)}?page=${page}&limit=24`,
            { cache: 'no-store' }
        );
        if (!res.ok) return null;
        const json = await res.json();
        return json?.data || null;
    } catch (err) {
        console.error('Error fetching category products:', err);
        return null;
    }
}

function buildCategorySchema(category, canonicalUrl, siteUrl) {
    const customSchema = parseSchemaMarkup(category?.schema_markup);
    if (customSchema) return customSchema;

    const name = category.categoryName || 'Category';
    const description =
        (category.meta_description && category.meta_description.trim()) ||
        `Explore wholesale ${name} products at Cursive Letters Ly.`;

    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name,
        description,
        inLanguage: 'en-IN',
        image: category.image || undefined,
        breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: `${siteUrl}/`,
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Categories',
                    item: `${siteUrl}/categories`,
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name,
                    item: canonicalUrl,
                },
            ],
        },
    };
}

export async function generateMetadata({ params }) {
    const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://cursiveletters.in';
    try {
        const resolvedParams = await params;
        const slug = resolvedParams?.slug || resolvedParams?.categoryID;
        const category = await fetchCategoryDetail(slug);

        if (!category) {
            return {
                title: 'Category Not Found | Cursive Letters Ly',
                description: 'The requested wholesale product category could not be found.',
            };
        }

        const defaultTitle = `${category.categoryName} | Cursive Letters Ly`;
        const defaultDescription = `Explore wholesale ${category.categoryName} products at Cursive Letters Ly.`;
        const defaultCanonical = `${siteUrl}/categories/${category.slug || category.categoryID}`;
        const canonical = normalizeCanonical(category.canonical_url, siteUrl, defaultCanonical);
        const title = (category.meta_title && category.meta_title.trim()) || defaultTitle;
        const description = (category.meta_description && category.meta_description.trim()) || defaultDescription;
        const defaultImage = safeUrl(category.image || `${siteUrl}/logo.png`, siteUrl, `${siteUrl}/logo.png`);

        const openGraph = parseOgCode(
            category.og_code,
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
        console.error('Error generating category metadata:', err);
        return {
            title: 'Cursive Letters Ly',
            description: 'Wholesale stationery and imported products at Cursive Letters Ly.',
        };
    }
}

export default async function CategoryDetailPage({ params, searchParams }) {
    const resolvedParams = await params;
    const resolvedSearchParams = await searchParams;
    const slug = resolvedParams?.slug || resolvedParams?.categoryID;
    const pageNum = Math.max(1, parseInt(resolvedSearchParams?.page) || 1);

    const [category, productsData] = await Promise.all([
        fetchCategoryDetail(slug),
        fetchCategoryProducts(slug, pageNum),
    ]);

    const siteUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://cursiveletters.in';
    const defaultCanonical = category
        ? `${siteUrl}/categories/${category.slug || category.categoryID}`
        : `${siteUrl}/categories/${slug}`;
    const canonical = normalizeCanonical(category?.canonical_url, siteUrl, defaultCanonical);
    const schemaJson = category ? buildCategorySchema(category, canonical, siteUrl) : null;

    return (
        <>
            {schemaJson && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
                />
            )}
            <CategoryProductsClient
                slug={slug}
                initialCategory={category}
                initialProductsData={productsData}
                initialPage={pageNum}
            />
        </>
    );
}
