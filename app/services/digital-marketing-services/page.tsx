import type { Metadata } from "next";
import DigitalMarketingServicePage from "components/services/DigitalMarketingServicePage";

export const metadata: Metadata = {
  title:
    "Digital Marketing Services | Digital Marketing Company | Believers Software",
  description:
    "Believers Software is a digital marketing company offering SEO, paid ads, social media, content and email marketing. Get a free digital marketing plan.",
  keywords: [
    "digital marketing services",
    "digital marketing service",
    "digital marketing company",
  ],
  alternates: {
    canonical: "https://www.believerssoftware.com/services/digital-marketing-services",
  },
  openGraph: {
    title:
      "Digital Marketing Services | Digital Marketing Company | Believers Software",
    description:
      "Believers Software is a digital marketing company offering SEO, paid ads, social media, content and email marketing. Get a free digital marketing plan.",
    url: "https://www.believerssoftware.com/services/digital-marketing-services",
    siteName: "Believers Software",
    type: "website",
  },
};

const digitalMarketingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Digital Marketing Services",
      serviceType: "Digital marketing company",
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
          name: "What are digital marketing services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Digital marketing services help a business attract customers online. They typically include SEO, paid ads, social media, content, email marketing and reporting.",
          },
        },
        {
          "@type": "Question",
          name: "What does a digital marketing company do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A digital marketing company plans your strategy, runs campaigns across the right channels, builds content, tracks results and improves performance over time.",
          },
        },
        {
          "@type": "Question",
          name: "How much do digital marketing services cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on channels, goals and competition. Paid ad spend is separate from our fee. We quote after a free consultation.",
          },
        },
        {
          "@type": "Question",
          name: "How long before I see results?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Paid ads can generate leads within weeks. SEO and content marketing usually take several months to build momentum.",
          },
        },
        {
          "@type": "Question",
          name: "Which digital marketing channel is best for my business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on your customers and goals. Local businesses often start with local SEO and search ads, while e-commerce may combine ads, email and SEO.",
          },
        },
        {
          "@type": "Question",
          name: "Do you guarantee results?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. We commit to the right work, honest reporting and constant optimization, but no company can honestly guarantee specific rankings or sales.",
          },
        },
        {
          "@type": "Question",
          name: "Do I own my ad accounts and content?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Your ad accounts, analytics, website and content stay in your name. There is no lock-in.",
          },
        },
        {
          "@type": "Question",
          name: "Can you build or fix my website too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We design and develop websites, so we can improve landing pages, speed and tracking as part of your marketing.",
          },
        },
      ],
    },
  ],
};

export default function DigitalMarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(digitalMarketingSchema),
        }}
      />
      <DigitalMarketingServicePage />
    </>
  );
}
