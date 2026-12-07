// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";

import { Saira } from "next/font/google";
import ClientLayout from "./client-layout";
import RootLayoutComponent from "components/layout/RootLayout";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";


const saira = Saira({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-saira",
});

/* ---------------- METADATA ---------------- */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  title: "Believers Software — Custom Web Apps, WordPress, SEO & Security",
  description:
    "Believers Software is a full-service web & digital growth agency offering custom JavaScript & WordPress development, SEO, digital marketing, and security under one roof.",
  keywords: [
    "JavaScript Development",
    "WordPress Development",
    "WooCommerce",
    "React",
    "Next.js",
    "Software Development",
    "Mobile App Development",
    "SEO Services",
    "WordPress Security",
    "Website Maintenance",
  ],
  icons: {
    icon: [
      { url: "/favicon-transparent.png", type: "image/png" },
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon-transparent.png",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Believers Software — Full-Service Web & Digital Growth Agency",
    description:
      "A website that actually earns its keep — custom JavaScript apps, WordPress development, SEO, marketing, and security handled by one accountable team.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Believers Software — Full-Service Web & Digital Growth Agency",
    description:
      "A website that actually earns its keep — custom JavaScript apps, WordPress development, SEO, marketing, and security.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

/* ---------------- ROOT LAYOUT ---------------- */

import Header from "components/layout/Header";
import Footer from "components/layout/Footer";
import FloatingCTA from "components/layout/FloatingCTA";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={saira.variable}>
      <body className={`${saira.className} font-sans antialiased`}>
        {/* NoScript Fallback */}
        <noscript>
          <style>
            {`
              * {
                opacity: 1 !important;
                transform: none !important;
              }
            `}
          </style>
        </noscript>

        <RootLayoutComponent>
          <ClientLayout>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow pt-32 md:pt-24">{children}</main>
              <Footer />
              <FloatingCTA />
            </div>
          </ClientLayout>
        </RootLayoutComponent>
      </body>
    </html>
  );
}
