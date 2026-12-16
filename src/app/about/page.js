import AboutClient from './AboutClient';

export const metadata = {
    title: 'About Cursive Letters Ly | Wholesale Importers in India',
    description: 'Learn about Cursive Letters Ly, an importer and wholesaler of stationery, creative accessories and premium products in India. Explore our wholesale solutions.',
    alternates: {
        canonical: 'https://cursiveletters.in/about',
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: 'website',
        title: 'About Cursive Letters Ly | Wholesale Importers in India',
        description: 'Learn about Cursive Letters, an importer and wholesaler of stationery, creative accessories and premium products.',
        url: 'https://cursiveletters.in/about',
        siteName: 'Cursive Letters Ly',
        images: [
            {
                url: 'https://cly-pull-bunny.b-cdn.net/sliders/desktop/Untitled-2.jpg-1776953866124-jwe5h3k76u.jpeg',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'About Cursive Letters Ly',
        description: 'Discover Cursive Letters, importers and wholesalers of premium products.',
        images: ['https://cly-pull-bunny.b-cdn.net/sliders/desktop/Untitled-2.jpg-1776953866124-jwe5h3k76u.jpeg'],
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
            description: 'Importers and wholesalers of stationery products, creative accessories and premium products.',
            telephone: '+91-99589-66630',
            email: 'cursivelettersly@gmail.com',
        },
        {
            '@type': 'AboutPage',
            '@id': 'https://cursiveletters.in/about#webpage',
            url: 'https://cursiveletters.in/about',
            name: 'About Cursive Letters',
            description: 'Learn about Cursive Letters, importers and wholesalers of stationery products, creative accessories and premium products in India.',
            isPartOf: {
                '@id': 'https://cursiveletters.in/#website',
            },
            about: {
                '@id': 'https://cursiveletters.in/#organization',
            },
            breadcrumb: {
                '@id': 'https://cursiveletters.in/about#breadcrumb',
            },
            inLanguage: 'en-IN',
        },
        {
            '@type': 'BreadcrumbList',
            '@id': 'https://cursiveletters.in/about#breadcrumb',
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
                    name: 'About Us',
                    item: 'https://cursiveletters.in/about',
                },
            ],
        },
    ],
};

export default function AboutPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <AboutClient />
        </>
    );
}
