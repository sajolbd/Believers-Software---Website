import type { Metadata } from "next";
import WebDevServicePage from "components/services/WebDevServicePage";

export const metadata: Metadata = {
  title: "Website Design & Development Company | Believers Software",
  description:
    "Believers Software is a website design company and website development company building fast, secure, SEO-ready JavaScript and WordPress websites. Get a free quote.",
  keywords: [
    "website design company",
    "website development company",
    "website design and development company",
  ],
  alternates: {
    canonical: "https://www.believerssoftware.com/services/website-design-development-company",
  },
  openGraph: {
    title: "Website Design & Development Company | Believers Software",
    description:
      "Believers Software is a website design company and website development company building fast, secure, SEO-ready JavaScript and WordPress websites. Get a free quote.",
    url: "https://www.believerssoftware.com/services/website-design-development-company",
    siteName: "Believers Software",
    type: "website",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Design & Development",
  provider: {
    "@type": "Organization",
    name: "Believers Software",
    url: "https://www.believerssoftware.com",
  },
  serviceType: "Website design and development company",
  areaServed: "Worldwide",
};

export default function WebDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <WebDevServicePage />
    </>
  );
}
