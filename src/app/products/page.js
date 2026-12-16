import ProductsClient from './ProductsClient';

export const metadata = {
    title: 'Wholesale Stationery & Imported Products | Cursive Letters Ly',
    description: 'Buy wholesale stationery and imported products at Cursive Letters. Explore notebooks, pencil boxes, art supplies, creative accessories and more at competitive bulk prices.',
    alternates: {
        canonical: 'https://cursiveletters.in/products',
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: 'website',
        title: 'Cursive Letters Ly| Wholesale Stationery & Imported Products',
        description: 'Explore wholesale stationery, imported products, notebooks, art supplies and creative accessories at competitive bulk prices.',
        url: 'https://cursiveletters.in/products',
        siteName: 'Cursive Letters',
        images: [
            {
                url: 'https://cursiveletters.in/_next/image?url=https%3A%2F%2Fcly-pull-bunny.b-cdn.net%2Fimage_1f3277d3_sXPaA.jpg&w=640&q=75',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Cursive Letters Ly | Wholesale Stationery',
        description: 'Explore wholesale stationery and imported products at Cursive Letters.',
        images: ['https://cursiveletters.in/_next/image?url=https%3A%2F%2Fcly-pull-bunny.b-cdn.net%2Fimage_1f3277d3_sXPaA.jpg&w=640&q=75'],
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': 'https://cursiveletters.in/#organization',
            name: 'Cursive Letters',
            legalName: 'SHUDDHARTH INDIA PRIVATE LIMITED',
            url: 'https://cursiveletters.in/',
            email: 'cursivelettersly@gmail.com',
            telephone: '+91-99589-66630',
        },
        {
            '@type': 'WebSite',
            '@id': 'https://cursiveletters.in/#website',
            url: 'https://cursiveletters.in/',
            name: 'Cursive Letters',
            publisher: {
                '@id': 'https://cursiveletters.in/#organization',
            },
        },
        {
            '@type': 'CollectionPage',
            '@id': 'https://cursiveletters.in/products#webpage',
            url: 'https://cursiveletters.in/products',
            name: 'Wholesale Stationery & Imported Products',
            description: 'Explore a wide range of imported products and quality stationery at wholesale prices from Cursive Letters.',
            isPartOf: {
                '@id': 'https://cursiveletters.in/#website',
            },
            about: {
                '@id': 'https://cursiveletters.in/#organization',
            },
            breadcrumb: {
                '@id': 'https://cursiveletters.in/products#breadcrumb',
            },
            inLanguage: 'en-IN',
        },
        {
            '@type': 'BreadcrumbList',
            '@id': 'https://cursiveletters.in/products#breadcrumb',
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
                    name: 'Shop',
                    item: 'https://cursiveletters.in/products',
                },
            ],
        },
    ],
};

export default function ProductsPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ProductsClient />
        </>
    );
}
