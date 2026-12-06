import type { Metadata } from "next";
import EcommerceWebsiteDevelopmentServicePage from "components/services/EcommerceWebsiteDevelopmentServicePage";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";

const pageUrl = `${SITE_URL}/services/ecommerce-website-development-company`;

export const metadata: Metadata = {
  title:
    "Ecommerce Website Development Company | Ecommerce Website Development Services | Believers Software",
  description:
    "Believers Software is an ecommerce website development company. Our ecommerce website development services build fast, secure online stores that sell. Get a free estimate.",
  keywords: [
    "ecommerce website development company",
    "ecommerce website development services",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Ecommerce Website Development Company | Ecommerce Website Development Services | Believers Software",
    description:
      "Believers Software is an ecommerce website development company. Our ecommerce website development services build fast, secure online stores that sell. Get a free estimate.",
    url: pageUrl,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Ecommerce Website Development Company | Ecommerce Website Development Services | Believers Software",
    description:
      "Believers Software is an ecommerce website development company. Our ecommerce website development services build fast, secure online stores that sell. Get a free estimate.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const ecommerceWebsiteDevelopmentSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Ecommerce Website Development Services",
      serviceType: "Ecommerce website development company",
      provider: {
        "@type": "Organization",
        name: "Believers Software",
        url: "https://www.believerssoftware.com",
      },
      areaServed: "Worldwide",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does an ecommerce website development company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "An ecommerce website development company plans, designs and builds your online store, including product catalog, checkout, payments, shipping, integrations, security and speed, then supports it after launch.",
          },
        },
        {
          "@type": "Question",
          name: "What are ecommerce website development services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ecommerce website development services include platform selection, store design, development, payment and shipping setup, system integrations, migration, testing, launch and ongoing support.",
          },
        },
        {
          "@type": "Question",
          name: "How much does ecommerce website development cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the platform, catalog size, integrations and custom features. We provide a fixed quote after a free consultation.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to build an ecommerce website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timelines depend on scope. A focused store can launch much sooner than a large custom platform. You get a clear delivery date before you sign.",
          },
        },
        {
          "@type": "Question",
          name: "Should I choose WooCommerce or a custom store?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "WooCommerce suits smaller catalogs and teams who want easy editing and a quicker launch. A custom storefront suits high traffic, unique features and long-term scale. We advise after learning your goals.",
          },
        },
        {
          "@type": "Question",
          name: "Can you migrate my existing store?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We migrate products, customers and orders, set up redirects to protect rankings and monitor the switch.",
          },
        },
        {
          "@type": "Question",
          name: "Can you connect my store to payments and shipping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We integrate payment gateways, couriers, accounting, inventory and CRM tools that fit your business.",
          },
        },
        {
          "@type": "Question",
          name: "Will my store be fast and secure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We build for 95+ Core Web Vitals and include SSL, hardening and backups, with optional monthly maintenance.",
          },
        },
        {
          "@type": "Question",
          name: "Do I own my store?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You own the store, code, data and accounts. There is no lock-in.",
          },
        },
      ],
    },
  ],
};

export default function EcommerceWebsiteDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ecommerceWebsiteDevelopmentSchema),
        }}
      />
      <EcommerceWebsiteDevelopmentServicePage />
    </>
  );
}
