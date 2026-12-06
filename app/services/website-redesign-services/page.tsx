import type { Metadata } from "next";
import WebsiteRedesignServicePage from "components/services/WebsiteRedesignServicePage";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";

const pageUrl = `${SITE_URL}/services/website-redesign-services`;

export const metadata: Metadata = {
  title:
    "Website Redesign Services | Website Redesign Company | Believers Software",
  description:
    "Believers Software is a website redesign company and agency. Our website redesign services improve design, speed and conversions while protecting your SEO. Get a free audit.",
  keywords: [
    "website redesign services",
    "website redesign company",
    "website redesign agency",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Website Redesign Services | Website Redesign Company | Believers Software",
    description:
      "Believers Software is a website redesign company and agency. Our website redesign services improve design, speed and conversions while protecting your SEO. Get a free audit.",
    url: pageUrl,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Website Redesign Services | Website Redesign Company | Believers Software",
    description:
      "Believers Software is a website redesign company and agency. Our website redesign services improve design, speed and conversions while protecting your SEO. Get a free audit.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const websiteRedesignSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Website Redesign Services",
      serviceType: "Website redesign company",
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
          name: "What are website redesign services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Website redesign services improve an existing site's design, structure, speed, mobile experience and conversion performance, while protecting its content and search rankings.",
          },
        },
        {
          "@type": "Question",
          name: "What does a website redesign company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A website redesign company audits your current site, plans what to keep and change, redesigns the layout and experience, rebuilds it, migrates content and launches without losing SEO.",
          },
        },
        {
          "@type": "Question",
          name: "How much do website redesign services cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on page count, depth of change, features and content. We provide a fixed quote after a free audit.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a website redesign take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timelines depend on scope. You receive a clear delivery date during planning, before you sign.",
          },
        },
        {
          "@type": "Question",
          name: "Will a redesign hurt my Google rankings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not if it is planned properly. We map your ranking pages, set 301 redirects, preserve key content and monitor rankings after launch.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need a full redesign or just a refresh?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If your structure and content still work, a visual refresh may be enough. If speed, structure or platform limits are the problem, a full redesign is better. Our audit tells you which.",
          },
        },
        {
          "@type": "Question",
          name: "Can you keep my content?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We keep and improve content that works, rewrite what does not and remove what is outdated.",
          },
        },
        {
          "@type": "Question",
          name: "Will my redesigned site be mobile-friendly and fast?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We design mobile-first and target 95+ Core Web Vitals.",
          },
        },
        {
          "@type": "Question",
          name: "Do I own my redesigned website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You own the design files, code, content and accounts. There is no lock-in.",
          },
        },
      ],
    },
  ],
};

export default function WebsiteRedesignPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteRedesignSchema),
        }}
      />
      <WebsiteRedesignServicePage />
    </>
  );
}
