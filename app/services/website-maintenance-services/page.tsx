import type { Metadata } from "next";
import WebsiteMaintenanceServicePage from "components/services/WebsiteMaintenanceServicePage";

export const metadata: Metadata = {
  title:
    "Website Maintenance Services | Website Maintenance Service | Believers Software",
  description:
    "Believers Software provides website maintenance services: updates, security, backups, speed, monitoring and content changes. Get a free website health check.",
  keywords: [
    "website maintenance services",
    "website maintenance",
    "website maintenance service",
  ],
  alternates: {
    canonical: "https://www.believerssoftware.com/services/website-maintenance-services",
  },
  openGraph: {
    title:
      "Website Maintenance Services | Website Maintenance Service | Believers Software",
    description:
      "Believers Software provides website maintenance services: updates, security, backups, speed, monitoring and content changes. Get a free website health check.",
    url: "https://www.believerssoftware.com/services/website-maintenance-services",
    siteName: "Believers Software",
    type: "website",
  },
};

const maintenanceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Website Maintenance Services",
      serviceType: "Website maintenance service",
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
          name: "What are website maintenance services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Website maintenance services keep your site updated, secure, backed up, fast and online. They typically include software updates, security monitoring, backups, speed tuning, uptime monitoring, content changes and support.",
          },
        },
        {
          "@type": "Question",
          name: "Why is website maintenance important?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Outdated software, weak security and slow pages lead to hacks, lost rankings and lost customers. Regular maintenance prevents these problems and costs far less than emergency repairs.",
          },
        },
        {
          "@type": "Question",
          name: "How much does website maintenance cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the platform, size, e-commerce needs and how much content support you want. We quote a fixed monthly price after a free health check.",
          },
        },
        {
          "@type": "Question",
          name: "What does a website maintenance service include?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our service includes updates, security, backups, speed optimization, uptime monitoring, SEO and analytics checks, content changes and bug-fix support, depending on your plan.",
          },
        },
        {
          "@type": "Question",
          name: "Do you maintain websites you did not build?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We audit the site first, fix urgent issues, then maintain it, with no rebuild needed.",
          },
        },
        {
          "@type": "Question",
          name: "Can you maintain WordPress and custom websites?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We maintain WordPress, WooCommerce and custom React, Next.js and Node.js websites.",
          },
        },
        {
          "@type": "Question",
          name: "Is there a contract?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No lock-in. Plans are month-to-month, and you keep ownership of your website, content and accounts.",
          },
        },
        {
          "@type": "Question",
          name: "What if my site is already hacked or broken?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We clean and repair it first as a one-time job, then move it onto a maintenance plan to prevent a repeat.",
          },
        },
      ],
    },
  ],
};

export default function WebsiteMaintenancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(maintenanceSchema) }}
      />
      <WebsiteMaintenanceServicePage />
    </>
  );
}
