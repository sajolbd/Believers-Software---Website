import type { Metadata } from "next";
import ContactClient from "./contact-client";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";

export const metadata: Metadata = {
  title: "Contact Us — Believers Software | Web Apps, WordPress, SEO & Security",
  description:
    "Get in touch with Believers Software. Office: House No 1787, Merul Badda, Dhaka 1212. Phone/WhatsApp: +8801716878931. Guaranteed response within 1 business day.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Believers Software — Full-Service Web & Growth Agency",
    description:
      "Have a project in mind? Tell us about your web development, SEO, digital marketing, or security needs. Office: House No 1787, Merul Badda, Dhaka 1212.",
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Believers Software — Full-Service Web & Growth Agency",
    description:
      "Have a project in mind? Tell us about your web development, SEO, digital marketing, or security needs.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
