import TermsClient from './TermsClient';

export const metadata = {
    title: 'Terms and Conditions | Cursive Letters Ly',
    description: 'Read the Terms and Conditions of Cursive Letters to understand the terms governing website access, wholesale purchases, orders, payments and customer responsibilities.',
    alternates: {
        canonical: 'https://cursiveletters.in/terms-and-conditions',
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: 'website',
        title: 'Terms and Conditions | Cursive Letters Ly',
        description: 'Read the terms governing website access, wholesale purchases, orders and customer responsibilities at Cursive Letters.',
        url: 'https://cursiveletters.in/terms-and-conditions',
    },
    twitter: {
        card: 'summary',
        title: 'Terms and Conditions | Cursive Letters Ly',
        description: 'Review the Terms and Conditions for using the Cursive Letters website and services.',
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': 'https://cursiveletters.in/terms-and-conditions#webpage',
            url: 'https://cursiveletters.in/terms-and-conditions',
            name: 'Terms and Conditions | Cursive Letters',
            description: 'Read the Terms and Conditions governing the use of the Cursive Letters website and its services.',
            isPartOf: {
                '@id': 'https://cursiveletters.in/#website',
            },
            breadcrumb: {
                '@id': 'https://cursiveletters.in/terms-and-conditions#breadcrumb',
            },
        },
        {
            '@type': 'BreadcrumbList',
            '@id': 'https://cursiveletters.in/terms-and-conditions#breadcrumb',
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
                    name: 'Terms and Conditions',
                    item: 'https://cursiveletters.in/terms-and-conditions',
                },
            ],
        },
    ],
};

export default function TermsAndConditionsPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <TermsClient />
        </>
    );
}
