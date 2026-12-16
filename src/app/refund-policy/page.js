import RefundPolicyClient from './RefundPolicyClient';

export const metadata = {
    title: 'Refund Policy | Cursive Letters Ly',
    description: 'Read the Cursive Letters Refund Policy to understand order cancellations, refund eligibility, return conditions and the process for requesting assistance.',
    alternates: {
        canonical: 'https://cursiveletters.in/refund-policy',
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: 'website',
        title: 'Refund Policy | Cursive Letters Ly',
        description: 'Understand refund eligibility, order cancellations and return conditions at Cursive Letters.',
        url: 'https://cursiveletters.in/refund-policy',
    },
    twitter: {
        card: 'summary',
        title: 'Refund Policy | Cursive Letters Ly',
        description: 'Read the Cursive Letters Refund Policy for information about returns, cancellations and refunds.',
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': 'https://cursiveletters.in/refund-policy#webpage',
            url: 'https://cursiveletters.in/refund-policy',
            name: 'Refund Policy | Cursive Letters',
            description: 'Read the Refund Policy of Cursive Letters to understand return conditions, order cancellations and refund procedures.',
            isPartOf: {
                '@id': 'https://cursiveletters.in/#website',
            },
            breadcrumb: {
                '@id': 'https://cursiveletters.in/refund-policy#breadcrumb',
            },
        },
        {
            '@type': 'BreadcrumbList',
            '@id': 'https://cursiveletters.in/refund-policy#breadcrumb',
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
                    name: 'Refund Policy',
                    item: 'https://cursiveletters.in/refund-policy',
                },
            ],
        },
    ],
};

export default function RefundPolicyPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <RefundPolicyClient />
        </>
    );
}
