import type { Metadata } from "next";
import SoftwareDevServicePage from "components/services/SoftwareDevServicePage";

export const metadata: Metadata = {
  title: "Software Development Company | Custom Software | Believers Software",
  description:
    "Believers Software is a software development company building custom web apps, SaaS products and business software. Get a free project estimate.",
  keywords: [
    "software development company",
    "software company",
    "software development",
  ],
  alternates: {
    canonical: "https://www.believerssoftware.com/services/software-development-company",
  },
  openGraph: {
    title: "Software Development Company | Custom Software | Believers Software",
    description:
      "Believers Software is a software development company building custom web apps, SaaS products and business software. Get a free project estimate.",
    url: "https://www.believerssoftware.com/services/software-development-company",
    siteName: "Believers Software",
    type: "website",
  },
};

const softwareDevSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Software Development",
      serviceType: "Software development company",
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
          name: "What does a software development company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A software development company designs, builds, tests, launches and maintains software, such as web applications, SaaS products, business systems and integrations, based on your requirements.",
          },
        },
        {
          "@type": "Question",
          name: "What is custom software development?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Custom software development means building software specifically for your business and workflows, rather than adapting a generic product.",
          },
        },
        {
          "@type": "Question",
          name: "How much does software development cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on scope, features, integrations and design complexity. We quote after a short discovery, with a fixed scope and price.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to build software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Small tools and MVPs can take weeks, while larger systems take months. You get a clear timeline with milestones before work begins.",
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
          name: "Can you improve or take over my existing software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We review existing code, then fix, extend or modernize it, or recommend a rebuild if that is cheaper long term.",
          },
        },
        {
          "@type": "Question",
          name: "What technologies do you use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We commonly use React, Next.js and Node.js for web applications and WordPress for content-driven sites, and choose the stack that fits your project.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer support after launch?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We offer month-to-month maintenance, monitoring, updates and new features, with no lock-in.",
          },
        },
      ],
    },
  ],
};

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareDevSchema) }}
      />
      <SoftwareDevServicePage />
    </>
  );
}
