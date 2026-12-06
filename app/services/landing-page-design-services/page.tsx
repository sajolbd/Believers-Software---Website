import type { Metadata } from "next";
import LandingPageDesignServicePage from "components/services/LandingPageDesignServicePage";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";

const pageUrl = `${SITE_URL}/services/landing-page-design-services`;

export const metadata: Metadata = {
  title:
    "Landing Page Design Services | Landing Page Design Company | Believers Software",
  description:
    "Believers Software is a landing page design company and agency. Our landing page design services build fast, high-converting pages for ads and campaigns. Get a free quote.",
  keywords: [
    "landing page design services",
    "landing page design company",
    "landing page design agency",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Landing Page Design Services | Landing Page Design Company | Believers Software",
    description:
      "Believers Software is a landing page design company and agency. Our landing page design services build fast, high-converting pages for ads and campaigns. Get a free quote.",
    url: pageUrl,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Landing Page Design Services | Landing Page Design Company | Believers Software",
    description:
      "Believers Software is a landing page design company and agency. Our landing page design services build fast, high-converting pages for ads and campaigns. Get a free quote.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const landingPageDesignSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Landing Page Design Services",
      serviceType: "Landing page design company",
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
          name: "What are landing page design services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Landing page design services cover planning, writing, designing, building and tracking a page built to get one specific action, such as a sign-up, enquiry or purchase.",
          },
        },
        {
          "@type": "Question",
          name: "What does a landing page design company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A landing page design company defines the goal and message, designs a persuasive layout, writes the copy, builds a fast mobile-friendly page and sets up conversion tracking.",
          },
        },
        {
          "@type": "Question",
          name: "How much do landing page design services cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the number of pages, copy needs and features. We provide a fixed quote after a free consultation.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to design a landing page?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A single focused page is usually much quicker than a full website. You receive a clear delivery date before you sign.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between a landing page and a homepage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A homepage serves many visitors and goals. A landing page is built for one audience and one action, usually matched to a specific ad or campaign.",
          },
        },
        {
          "@type": "Question",
          name: "Can you guarantee a conversion rate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Conversion depends on your offer, traffic quality and market. We design based on proven principles and improve through testing.",
          },
        },
        {
          "@type": "Question",
          name: "Do you write the copy?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We can write benefit-led copy, or work with copy you already have.",
          },
        },
        {
          "@type": "Question",
          name: "Will my landing page work on mobile?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every page is designed mobile-first and tested on real devices.",
          },
        },
        {
          "@type": "Question",
          name: "Do I own the landing page?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You own the design files, code and accounts. There is no lock-in.",
          },
        },
      ],
    },
  ],
};

export default function LandingPageDesignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(landingPageDesignSchema),
        }}
      />
      <LandingPageDesignServicePage />
    </>
  );
}
