import type { Metadata } from "next";
import CustomWebDevelopmentServicePage from "components/services/CustomWebDevelopmentServicePage";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";

const pageUrl = `${SITE_URL}/services/custom-web-development-services`;

export const metadata: Metadata = {
  title:
    "Custom Web Development Services | Custom Web Development Company | Believers Software",
  description:
    "Believers Software is a custom web development company. Our custom web development services build fast, secure web apps, portals and platforms. Get a free estimate.",
  keywords: [
    "custom web development services",
    "custom web development company",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title:
      "Custom Web Development Services | Custom Web Development Company | Believers Software",
    description:
      "Believers Software is a custom web development company. Our custom web development services build fast, secure web apps, portals and platforms. Get a free estimate.",
    url: pageUrl,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Custom Web Development Services | Custom Web Development Company | Believers Software",
    description:
      "Believers Software is a custom web development company. Our custom web development services build fast, secure web apps, portals and platforms. Get a free estimate.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const customWebDevelopmentSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Web Development Services",
      serviceType: "Custom web development company",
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
          name: "What are custom web development services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Custom web development services cover designing and building web applications, portals, platforms and websites from scratch to fit your business needs, rather than adapting a template or ready-made product.",
          },
        },
        {
          "@type": "Question",
          name: "What does a custom web development company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A custom web development company plans, designs, builds, tests, launches and maintains bespoke web software, including front end, back end, databases, APIs and integrations.",
          },
        },
        {
          "@type": "Question",
          name: "How much do custom web development services cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on scope, features, integrations and design complexity. We quote after discovery, with a fixed scope and price.",
          },
        },
        {
          "@type": "Question",
          name: "How long does custom web development take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Small tools and MVPs can take weeks, while larger platforms take months. You get a clear timeline with milestones before work begins.",
          },
        },
        {
          "@type": "Question",
          name: "Custom web development or a template: which is better?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Templates are cheaper and quicker but limit features and performance. Custom development suits unique workflows, integrations, scale and products where the software is the business.",
          },
        },
        {
          "@type": "Question",
          name: "Do I own the source code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You own the source code, designs and data. There is no lock-in.",
          },
        },
        {
          "@type": "Question",
          name: "What technologies do you use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We commonly use React, Next.js and Node.js with REST APIs, and choose the stack that fits your project.",
          },
        },
        {
          "@type": "Question",
          name: "Can you improve or take over existing code?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We review existing code, then fix, extend or modernize it, or recommend a rebuild if that is cheaper long term.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide support after launch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We offer month-to-month maintenance, monitoring, updates and new features, with no lock-in.",
          },
        },
      ],
    },
  ],
};

export default function CustomWebDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(customWebDevelopmentSchema),
        }}
      />
      <CustomWebDevelopmentServicePage />
    </>
  );
}
