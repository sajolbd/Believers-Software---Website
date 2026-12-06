import type { Metadata } from "next";
import CustomWebsiteDesignServicePage from "components/services/CustomWebsiteDesignServicePage";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";

const pageUrl = `${SITE_URL}/services/custom-website-design-agency`;

export const metadata: Metadata = {
  title:
    "Custom Website Design Agency | Custom Website Design Services | Believers Software",
  description:
    "Believers Software is a custom website design agency offering custom website design services for businesses. Unique, fast, SEO-ready sites. Get a free consultation.",
  keywords: [
    "custom website design agency",
    "custom website design services",
    "custom website design company",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Custom Website Design Agency | Custom Website Design Services | Believers Software",
    description:
      "Believers Software is a custom website design agency offering custom website design services for businesses. Unique, fast, SEO-ready sites. Get a free consultation.",
    url: pageUrl,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Custom Website Design Agency | Custom Website Design Services | Believers Software",
    description:
      "Believers Software is a custom website design agency offering custom website design services for businesses. Unique, fast, SEO-ready sites. Get a free consultation.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const customWebsiteDesignSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Website Design Services",
      serviceType: "Custom website design agency",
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
          name: "What does a custom website design agency do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A custom website design agency plans, designs and builds a website from scratch around your brand, customers and goals, rather than adapting a pre-made template.",
          },
        },
        {
          "@type": "Question",
          name: "What are custom website design services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Custom website design services include discovery and strategy, UX and wireframes, brand-led visual design, development, testing, launch and ongoing support.",
          },
        },
        {
          "@type": "Question",
          name: "How much does custom website design cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the number of unique pages, functionality, e-commerce needs and content. We provide a fixed quote after a free consultation.",
          },
        },
        {
          "@type": "Question",
          name: "How long does custom website design take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timelines depend on scope. You get a clear delivery date during discovery, before you sign.",
          },
        },
        {
          "@type": "Question",
          name: "Custom design or a template: which is better?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A template is cheaper and faster but looks generic and limits you. Custom design suits businesses that need to stand out, convert better or support special features.",
          },
        },
        {
          "@type": "Question",
          name: "Will I own the design files and code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You own the design files, code, content and CMS. There is no lock-in.",
          },
        },
        {
          "@type": "Question",
          name: "Can you redesign my website without hurting SEO?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We audit rankings first, map old URLs with 301 redirects and preserve ranking content.",
          },
        },
        {
          "@type": "Question",
          name: "Do you build the website as well as design it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. As a design and development company, we build your approved designs in React, Next.js or WordPress.",
          },
        },
      ],
    },
  ],
};

export default function CustomWebsiteDesignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(customWebsiteDesignSchema),
        }}
      />
      <CustomWebsiteDesignServicePage />
    </>
  );
}
