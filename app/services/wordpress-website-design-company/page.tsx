import type { Metadata } from "next";
import WordPressWebsiteDevelopmentServicePage from "components/services/WordPressWebsiteDevelopmentServicePage";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";

const pageUrl = `${SITE_URL}/services/wordpress-website-design-company`;

export const metadata: Metadata = {
  title:
    "WordPress Website Design Company | WordPress Website Design Services | Believers Software",
  description:
    "Believers Software is a WordPress website design company and agency. Custom WordPress website design services that are fast, secure and easy to edit. Get a free quote.",
  keywords: [
    "wordpress website design company",
    "wordpress website design agency",
    "wordpress website design services",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "WordPress Website Design Company | WordPress Website Design Services | Believers Software",
    description:
      "Believers Software is a WordPress website design company and agency. Custom WordPress website design services that are fast, secure and easy to edit. Get a free quote.",
    url: pageUrl,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "WordPress Website Design Company | WordPress Website Design Services | Believers Software",
    description:
      "Believers Software is a WordPress website design company and agency. Custom WordPress website design services that are fast, secure and easy to edit. Get a free quote.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const wordpressWebsiteDesignSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "WordPress Website Design Services",
      serviceType: "WordPress website design company",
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
          name: "What does a WordPress website design company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A WordPress website design company plans, designs and builds your website on WordPress, including layouts, branding, mobile design, speed, SEO basics and training so you can edit it yourself.",
          },
        },
        {
          "@type": "Question",
          name: "What are WordPress website design services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "WordPress website design services include discovery, sitemap and wireframes, custom visual design, WordPress build, testing, editor training, launch and ongoing support.",
          },
        },
        {
          "@type": "Question",
          name: "How much do WordPress website design services cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the number of pages, custom features, e-commerce needs and content. We provide a fixed quote after a free consultation.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a WordPress website design project take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Timelines depend on scope. You receive a clear delivery date during discovery, before you sign.",
          },
        },
        {
          "@type": "Question",
          name: "Custom theme or ready-made theme: which is better?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A ready-made theme is cheaper and faster but looks generic and may carry unused code. A custom design suits brands that want to stand out and load fast.",
          },
        },
        {
          "@type": "Question",
          name: "Will I be able to edit the site myself?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We build with reusable blocks and give you editor training, so you can update content without breaking the layout.",
          },
        },
        {
          "@type": "Question",
          name: "Can you redesign my existing WordPress website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We audit rankings first, map old URLs with redirects and keep what already works.",
          },
        },
        {
          "@type": "Question",
          name: "Is a WordPress website secure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "WordPress is secure when properly built and maintained. We harden every site and offer monthly security and maintenance.",
          },
        },
        {
          "@type": "Question",
          name: "Do I own my WordPress website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You own the site, content, design and admin access. There is no lock-in.",
          },
        },
      ],
    },
  ],
};

export default function WordPressWebsiteDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(wordpressWebsiteDesignSchema),
        }}
      />
      <WordPressWebsiteDevelopmentServicePage />
    </>
  );
}
