import CategoriesClient from './CategoriesClient';

export const metadata = {
    title: 'Wholesale Product Categories | Cursive Letters Ly',
    description: 'Explore wholesale stationery, creative accessories and utility products at Cursive Letters. Perfect for retailers, shopkeepers and online sellers.',
    alternates: {
        canonical: 'https://cursiveletters.in/categories',
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: 'website',
        title: 'Wholesale Product Categories | Cursive Letters Ly',
        description: 'Explore imported stationery, creative accessories and utility products at wholesale prices.',
        url: 'https://cursiveletters.in/categories',
        siteName: 'Cursive Letters',
        images: [
            {
                url: 'https://cly-pull-bunny.b-cdn.net/sliders/desktop/4_(1)-1776955756189-ebwqh8akbp8.png',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Wholesale Product Categories | Cursive Letters Ly',
        description: 'Explore wholesale stationery, imported products and creative accessories.',
        images: ['https://cly-pull-bunny.b-cdn.net/sliders/desktop/4_(1)-1776955756189-ebwqh8akbp8.png'],
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'CollectionPage',
            '@id': 'https://cursiveletters.in/categories#webpage',
            url: 'https://cursiveletters.in/categories',
            name: 'Wholesale Product Categories',
            description: 'Explore wholesale stationery, imported products, creative accessories and utility product categories at Cursive Letters.',
            inLanguage: 'en-IN',
            breadcrumb: {
                '@id': 'https://cursiveletters.in/categories#breadcrumb',
            },
        },
        {
            '@type': 'BreadcrumbList',
            '@id': 'https://cursiveletters.in/categories#breadcrumb',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://cursiveletters.in/',
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Categories',
                    item: 'https://cursiveletters.in/categories',
                },
            ],
        },
    ],
};

export default function CategoriesPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <CategoriesClient />
        </>
    );
}
