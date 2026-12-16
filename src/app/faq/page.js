import FaqClient from './FaqClient';

export const metadata = {
    title: 'Wholesale Stationery FAQs | Cursive Letters Ly',
    description: 'Find answers to common questions about wholesale stationery, bulk orders, minimum order quantities, payments, shipping and imported products at Cursive Letters Ly.',
    alternates: {
        canonical: 'https://cursiveletters.in/faq',
    },
    robots: {
        index: true,
        follow: true,
    },
    openGraph: {
        type: 'website',
        title: 'Wholesale Stationery FAQs | Cursive Letters Ly',
        description: 'Find answers to common questions about wholesale stationery, bulk orders, payments and shipping at Cursive Letters.',
        url: 'https://cursiveletters.in/faq',
    },
    twitter: {
        card: 'summary',
        title: 'Wholesale Stationery FAQs | Cursive Letters Ly',
        description: 'Get answers to common questions about wholesale stationery, bulk orders and imported products.',
    },
};

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'FAQPage',
            '@id': 'https://cursiveletters.in/faq#faq',
            url: 'https://cursiveletters.in/faq',
            name: 'Frequently Asked Questions - Cursive Letters',
            mainEntity: [
                {
                    '@type': 'Question',
                    name: 'What products does Cursive Letters offer?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Cursive Letters is an importer and wholesaler of stationery products, creative accessories and everyday utility products.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'Does Cursive Letters offer wholesale stationery products?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Cursive Letters focuses on wholesale and bulk product supply for retailers, shopkeepers, distributors and online sellers.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'How can I place a bulk order?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'You can explore products on the website and contact the Cursive Letters team for bulk order enquiries, product availability and purchasing information.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'What is the minimum order quantity (MOQ)?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Minimum order quantity may vary depending on the product. Contact the Cursive Letters team to confirm the MOQ for a specific product.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'Does Cursive Letters provide GST invoices?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Contact the sales team to confirm GST invoice availability and applicable billing requirements.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'How can I check product availability?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'You can browse the Shop and Categories sections of the website. For specific product availability and bulk requirements, contact the Cursive Letters team.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'Does Cursive Letters supply products to online sellers and retailers?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Cursive Letters offers wholesale products for business buyers, including retailers, shopkeepers and online sellers.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'How can I contact Cursive Letters for wholesale enquiries?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Contact Cursive Letters by phone at +91 99589 66630 or email cursivelettersly@gmail.com.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'Where can I find product information?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Visit the Shop and Categories pages to explore available products. You can contact the Cursive Letters team for further product details.',
                    },
                },
                {
                    '@type': 'Question',
                    name: 'How can I get support for my order?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'For order-related assistance, contact the Cursive Letters team by phone or email with your order details.',
                    },
                },
            ],
        },
        {
            '@type': 'BreadcrumbList',
            '@id': 'https://cursiveletters.in/faq#breadcrumb',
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
                    name: 'FAQ',
                    item: 'https://cursiveletters.in/faq',
                },
            ],
        },
    ],
};

export default function FAQPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <FaqClient />
        </>
    );
}
