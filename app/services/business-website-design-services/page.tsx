import type { Metadata } from "next";
import BusinessWebsiteDesignServicePage from "components/services/BusinessWebsiteDesignServicePage";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";

const pageUrl = `${SITE_URL}/services/business-website-design-services`;

export const metadata: Metadata = {
  title:
    "Business Website Design Services | Small Business Website Design | Believers Software",
  description:
    "Believers Software is a business website design company offering business website design services and small business website design services. Get a free quote.",
  keywords: [
    "business website design services",
    "business website design company",
    "small business website design services",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Business Website Design Services | Small Business Website Design | Believers Software",
    description:
      "Believers Software is a business website design company offering business website design services and small business website design services. Get a free quote.",
    url: pageUrl,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Business Website Design Services | Small Business Website Design | Believers Software",
    description:
      "Believers Software is a business website design company offering business website design services and small business website design services. Get a free quote.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const businessWebsiteDesignSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Business Website Design Services",
      serviceType: "Business website design company",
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
          name: "What are business website design services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Business website design services cover planning, designing, building and launching a website for your company, including page structure, branding, mobile design, speed, SEO basics and ongoing support.",
          },
        },
        {
          "@type": "Question",
          name: "What does a business website design company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A business website design company plans your pages and message, designs the look, builds a fast and secure site, sets up tracking and often helps with SEO and marketing afterward.",
          },
        },
        {
          "@type": "Question",
          name: "How much do small business website design services cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the number of pages, features and content. We give a fixed quote after a free consultation, and you can start small and add pages later.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to build a business website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timelines depend on scope. You receive a clear delivery date before you sign.",
          },
        },
        {
          "@type": "Question",
          name: "What pages does my business website need?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most businesses need Home, Services, About, Contact and proof pages such as reviews or case studies. We recommend the right set for your goals.",
          },
        },
        {
          "@type": "Question",
          name: "Will my website work on mobile?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every site is designed mobile-first and tested on real phones, tablets and desktops.",
          },
        },
        {
          "@type": "Question",
          name: "Do I own my website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You own the design files, code, content and accounts. There is no lock-in.",
          },
        },
        {
          "@type": "Question",
          name: "Can you help my website get found on Google?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every build includes SEO fundamentals, and we offer ongoing SEO and marketing if you want more traffic.",
          },
        },
      ],
    },
  ],
};

export default function BusinessWebsiteDesignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(businessWebsiteDesignSchema),
        }}
      />
      <BusinessWebsiteDesignServicePage />
    </>
  );
}
