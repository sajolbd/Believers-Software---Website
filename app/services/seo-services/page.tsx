import type { Metadata } from "next";
import SeoServicePage from "components/services/SeoServicePage";

export const metadata: Metadata = {
  title: "SEO Services | SEO Company | Believers Software",
  description:
    "Believers Software is an SEO company offering technical SEO, on-page, local SEO and link building. Get a free SEO audit and a clear plan.",
  keywords: ["SEO services", "SEO service", "SEO company"],
  alternates: {
    canonical: "https://www.believerssoftware.com/services/seo-services",
  },
  openGraph: {
    title: "SEO Services | SEO Company | Believers Software",
    description:
      "Believers Software is an SEO company offering technical SEO, on-page, local SEO and link building. Get a free SEO audit and a clear plan.",
    url: "https://www.believerssoftware.com/services/seo-services",
    siteName: "Believers Software",
    type: "website",
  },
};

const seoSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "SEO Services",
      serviceType: "SEO company",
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
          name: "What are SEO services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SEO services are the work of improving a website so it ranks higher in search engines and attracts more qualified visitors. They typically include technical fixes, on-page optimization, content, local SEO and link building.",
          },
        },
        {
          "@type": "Question",
          name: "What does an SEO company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "An SEO company audits your site, finds what is holding back your rankings, fixes technical issues, optimizes and creates content, builds authority and reports on results.",
          },
        },
        {
          "@type": "Question",
          name: "How long does SEO take to work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Technical fixes can show effects within weeks, but meaningful ranking and traffic growth usually takes several months, depending on competition and your starting point.",
          },
        },
        {
          "@type": "Question",
          name: "Can you guarantee first-page rankings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Anyone who guarantees a ranking is not being honest, because search engines control results. We commit to doing the right work and showing you the data.",
          },
        },
        {
          "@type": "Question",
          name: "How much do your SEO services cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on your site size, competition and goals. We quote after a free audit so the price matches the real scope.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer local SEO?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our local SEO service covers Google Business Profile, citations, location pages and reviews.",
          },
        },
        {
          "@type": "Question",
          name: "Will I own my accounts and content?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Your website, analytics, Search Console and Business Profile stay in your name. There is no lock-in.",
          },
        },
        {
          "@type": "Question",
          name: "Can you fix my website as part of SEO?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Because we also design and develop websites, we can fix speed, structure and code issues directly.",
          },
        },
      ],
    },
  ],
};

export default function SeoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seoSchema) }}
      />
      <SeoServicePage />
    </>
  );
}
