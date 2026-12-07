import type { Metadata } from "next";
import Link from "next/link";
import Container from "components/shared/Container";
import PortfolioGridClient from "components/portfolio/PortfolioGridClient";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "lib/seo";
import { ArrowRight, CheckCircle2, LayoutGrid } from "lucide-react";

export const metadata: Metadata = {
  title: `All Projects | ${SITE_NAME}`,
  description:
    "Browse every project designed and engineered by Believers Software — corporate websites, e-commerce storefronts, SaaS platforms, and HRMS portals — with direct links to each live product.",
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
  openGraph: {
    title: `All Projects | ${SITE_NAME}`,
    description:
      "Every live production website, e-commerce store, and SaaS platform built by Believers Software, with direct links to each product.",
    url: `${SITE_URL}/projects`,
    siteName: SITE_NAME,
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `All Projects | ${SITE_NAME}`,
    description:
      "Every live production website, e-commerce store, and SaaS platform built by Believers Software, with direct links to each product.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#FCFDFD] pb-24">
      {/* Projects Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

        <Container className="relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/35 text-xs font-mono font-bold uppercase tracking-widest text-primary mb-5">
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Believers Software Projects</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-saira font-bold leading-[1.12] tracking-tight mb-5">
              Every Product We Have{" "}
              <span className="text-primary">Designed &amp; Shipped.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              A complete index of our live work — from BCA-certified Singapore engineering portals and multi-tenant pharmacy SaaS ERPs to high-velocity D2C stores and enterprise HRMS platforms. Open any card to visit the live product.
            </p>
          </div>
        </Container>
      </section>

      {/* All Projects Grid */}
      <section className="pt-12 sm:pt-16">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-2 flex items-center gap-2">
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Complete Project Index</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-saira font-bold text-slate-900">
                Filter by category and visit any live project.
              </h2>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-slate-700 border border-slate-200/80 hover:border-primary/40 hover:text-primary text-xs font-mono font-bold transition-colors shadow-sm shrink-0"
            >
              <span>Read the Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <PortfolioGridClient cardVariant="project" />
        </Container>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mt-20">
        <Container>
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white p-8 sm:p-12 border border-slate-800 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-primary/25 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/35 text-[11px] font-mono font-bold uppercase tracking-widest text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Want Your Product on This Page?
                </span>
                <h2 className="text-2xl sm:text-4xl font-saira font-bold leading-tight">
                  Let&apos;s design, build &amp; launch your next platform together.
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Whether you need a custom Next.js web application, a multi-tenant SaaS platform, an e-commerce storefront, or a corporate redesign, our engineering team delivers end-to-end.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/get-a-proposal"
                  className="btn-slide-primary px-6 py-3.5 text-sm font-saira font-bold inline-flex items-center gap-2"
                >
                  <span>Get a Free Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-sm font-saira font-bold text-white transition-colors"
                >
                  Book a Discovery Call
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
