import type { Metadata } from "next";
import WpSecurityServicePage from "components/services/WpSecurityServicePage";

export const metadata: Metadata = {
  title: "WordPress Security Service & Malware Removal | Believers Software",
  description:
    "WordPress security service and WordPress malware removal from Believers Software. Clean hacked sites, close the vulnerability and keep your site protected. Get a free scan.",
  keywords: [
    "wordpress security service",
    "wordpress malware removal",
    "wordpress security service and malware removal",
  ],
  alternates: {
    canonical: "https://www.believerssoftware.com/services/wordpress-security",
  },
  openGraph: {
    title: "WordPress Security Service & Malware Removal | Believers Software",
    description:
      "WordPress security service and WordPress malware removal from Believers Software. Clean hacked sites, close the vulnerability and keep your site protected. Get a free scan.",
    url: "https://www.believerssoftware.com/services/wordpress-security",
    siteName: "Believers Software",
    type: "website",
  },
};

const wpSecuritySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "WordPress Security Service and Malware Removal",
      serviceType: "WordPress security service",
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
          name: "What is a WordPress security service?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A WordPress security service protects your site from attacks through hardening, firewall and login protection, updates, malware scanning and backups. It also covers cleanup if your site is already hacked.",
          },
        },
        {
          "@type": "Question",
          name: "What is WordPress malware removal?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "WordPress malware removal is the process of finding and deleting infected files, backdoors, malicious code and spam from your site, then fixing the weakness that let attackers in.",
          },
        },
        {
          "@type": "Question",
          name: "How do I know if my WordPress site is hacked?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Common signs include redirects to other sites, Google or browser warnings, spam pages in search results, unknown admin users, sudden slowness and being locked out of your login.",
          },
        },
        {
          "@type": "Question",
          name: "How long does malware removal take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on how deep the infection goes. We confirm scope and timing after the free scan.",
          },
        },
        {
          "@type": "Question",
          name: "Will you remove my site from Google blacklist?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. After cleanup we request a review from the relevant warning services and help clear spam pages from search results. Review timing is up to the provider.",
          },
        },
        {
          "@type": "Question",
          name: "Can you guarantee my site will not be hacked again?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No honest provider can promise that. We fix the cause, harden the site and monitor it, which greatly lowers the risk.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need ongoing security after cleanup?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We recommend it. Most reinfections come from outdated plugins and weak access, which ongoing maintenance prevents.",
          },
        },
        {
          "@type": "Question",
          name: "Do you also work on WooCommerce stores?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We clean and protect WooCommerce stores with extra care for orders and customer data.",
          },
        },
      ],
    },
  ],
};

export default function WordPressSecurityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(wpSecuritySchema) }}
      />
      <WpSecurityServicePage />
    </>
  );
}
