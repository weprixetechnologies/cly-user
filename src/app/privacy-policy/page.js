import PrivacyPolicyClient from './PrivacyPolicyClient';

export const metadata = {
    title: 'Privacy Policy | Cursive Letters Ly',
    description: 'Read the Cursive Letters Privacy Policy to understand how we collect, use, protect and manage personal information when you visit our website or place an order.',
    alternates: {
        canonical: 'https://cursiveletters.in/privacy-policy',
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: 'website',
        title: 'Privacy Policy | Cursive Letters India',
        description: 'Learn how Cursive Letters collects, uses and protects personal information through its website and services.',
        url: 'https://cursiveletters.in/privacy-policy',
    },
    twitter: {
        card: 'summary',
        title: 'Privacy Policy | Cursive Letters India',
        description: 'Read the Cursive Letters Privacy Policy and understand how customer information is handled.',
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': 'https://cursiveletters.in/privacy-policy#webpage',
            url: 'https://cursiveletters.in/privacy-policy',
            name: 'Privacy Policy | Cursive Letters',
            description: 'Read the Privacy Policy of Cursive Letters to understand how personal information is collected, used and protected.',
            isPartOf: {
                '@id': 'https://cursiveletters.in/#website',
            },
            breadcrumb: {
                '@id': 'https://cursiveletters.in/privacy-policy#breadcrumb',
            },
        },
        {
            '@type': 'BreadcrumbList',
            '@id': 'https://cursiveletters.in/privacy-policy#breadcrumb',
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
                    name: 'Privacy Policy',
                    item: 'https://cursiveletters.in/privacy-policy',
                },
            ],
        },
    ],
};

export default function PrivacyPolicyPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <PrivacyPolicyClient />
        </>
    );
}
