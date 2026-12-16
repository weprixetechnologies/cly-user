import ContactClient from './ContactClient';

export const metadata = {
    title: 'Contact Cursive Letters Ly | Wholesale Enquiries India',
    description: 'Contact Cursive Letters for wholesale stationery, imported products and bulk order enquiries. Connect with our team for product information and business support.',
    alternates: {
        canonical: 'https://cursiveletters.in/contact',
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: 'website',
        title: 'Contact Cursive Letters | Wholesale Enquiries India',
        description: 'Contact Cursive Letters for wholesale stationery, imported products and bulk order enquiries.',
        url: 'https://cursiveletters.in/contact',
        siteName: 'Cursive Letters Ly',
        images: [
            {
                url: 'https://cly-pull-bunny.b-cdn.net/sliders/desktop/Untitled-2.jpg-1776953866124-jwe5h3k76u.jpeg',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Contact Cursive Letters Ly',
        description: 'Connect with Cursive Letters for wholesale and bulk order enquiries.',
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
            email: 'cursivelettersly@gmail.com',
            telephone: '+91-99589-66630',
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-99589-66630',
                email: 'cursivelettersly@gmail.com',
                contactType: 'customer service',
                availableLanguage: 'English',
            },
        },
        {
            '@type': 'ContactPage',
            '@id': 'https://cursiveletters.in/contact#webpage',
            url: 'https://cursiveletters.in/contact',
            name: 'Contact Cursive Letters',
            description: 'Contact Cursive Letters for wholesale stationery, imported products and bulk order enquiries.',
            isPartOf: {
                '@id': 'https://cursiveletters.in/#website',
            },
            about: {
                '@id': 'https://cursiveletters.in/#organization',
            },
            breadcrumb: {
                '@id': 'https://cursiveletters.in/contact#breadcrumb',
            },
            inLanguage: 'en-IN',
        },
        {
            '@type': 'BreadcrumbList',
            '@id': 'https://cursiveletters.in/contact#breadcrumb',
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
                    name: 'Contact Us',
                    item: 'https://cursiveletters.in/contact',
                },
            ],
        },
    ],
};

export default function ContactPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <ContactClient />
        </>
    );
}
