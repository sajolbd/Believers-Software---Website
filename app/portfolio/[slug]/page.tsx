import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "components/shared/Container";
import { AnimatedStatText } from "components/shared/AnimatedNumber";
import {
  CaseStudyScreenshotGallery,
  HeroMediaStage,
} from "components/portfolio/CaseStudyMediaShowcase";
import ProjectCard from "components/portfolio/ProjectCard";
import {
  getAllProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "lib/portfolioData";
import { SITE_NAME, SITE_URL } from "lib/seo";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  ExternalLink,
  Globe,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return {
      title: `Case Study Not Found | ${SITE_NAME}`,
    };
  }

  const ogImageUrl = `${SITE_URL}${project.coverImage}`;

  return {
    title: `${project.title} — Case Study | ${SITE_NAME}`,
    description: project.tagline,
    keywords: project.keywords,
    alternates: {
      canonical: `${SITE_URL}/portfolio/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | ${SITE_NAME}`,
      description: project.tagline,
      url: `${SITE_URL}/portfolio/${project.slug}`,
      siteName: SITE_NAME,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1440,
          height: 900,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${SITE_NAME}`,
      description: project.tagline,
      images: [ogImageUrl],
    },
  };
}

export default function PortfolioCaseStudyPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(
    project.slug,
    project.categorySlug,
    3
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.tagline,
    url: `${SITE_URL}/portfolio/${project.slug}`,
    image: `${SITE_URL}${project.coverImage}`,
    creator: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    datePublished: project.year,
    keywords: project.keywords.join(", "),
  };

  return (
    <div className="min-h-screen bg-[#FCFDFD] pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Breadcrumbs Bar */}
      <div className="bg-slate-50 border-b border-slate-200/70 py-3">
        <Container className="flex items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-saira text-slate-500 overflow-x-auto whitespace-nowrap"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link
              href="/portfolio"
              className="hover:text-primary transition-colors"
            >
              Portfolio
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-400">{project.category}</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-bold truncate max-w-[200px] sm:max-w-none">
              {project.shortTitle}
            </span>
          </nav>

          <Link
            href="/portfolio"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-600 hover:text-primary transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Projects</span>
          </Link>
        </Container>
      </div>

      {/* Case Study Hero Header */}
      <section className="relative pt-10 pb-10 sm:pt-14 sm:pb-12 overflow-hidden">
        <div className="hidden md:block absolute -top-10 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <Container className="relative z-10">
          {/* Top Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {project.category}
            </span>

            {project.liveUrl && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Production Site
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-mono font-bold">
              Built by Believers Software
            </span>
          </div>

          {/* Headline + Action Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-saira font-bold text-slate-900 leading-[1.14] tracking-tight mb-4">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
                {project.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-slide-primary px-6 py-3.5 text-sm font-saira font-bold inline-flex items-center gap-2"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <Link
                href={`/get-a-proposal?project=${encodeURIComponent(project.shortTitle)}`}
                className="px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-saira font-bold transition-colors inline-flex items-center gap-2"
              >
                <span>Build Something Similar</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Structured Project Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-10">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1">
                <Building2 className="w-3 h-3 text-primary" /> Client
              </span>
              <div className="text-sm font-saira font-bold text-slate-900">
                {project.client}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1">
                <MapPin className="w-3 h-3 text-primary" /> Market
              </span>
              <div className="text-sm font-saira font-bold text-slate-900">
                {project.location}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1">
                <Layers className="w-3 h-3 text-primary" /> Industry
              </span>
              <div className="text-sm font-saira font-bold text-slate-900">
                {project.industry}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
              <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1">
                <Clock className="w-3 h-3 text-primary" /> Timeline
              </span>
              <div className="text-sm font-saira font-bold text-slate-900">
                {project.duration}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs col-span-2 sm:col-span-1">
              <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-1">
                <Calendar className="w-3 h-3 text-primary" /> Year
              </span>
              <div className="text-sm font-saira font-bold text-slate-900">
                {project.year}
              </div>
            </div>
          </div>

          {/* Interactive Animated Walkthrough & Browser Mockup Stage */}
          <HeroMediaStage
            title={project.title}
            liveUrl={project.liveUrl}
            coverImage={project.coverImage}
            mobileImage={project.mobileImage}
            demoVideo={project.demoVideo}
          />
        </Container>
      </section>

      {/* Impact Metrics Strip */}
      <section className="py-6 sm:py-8">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:border-primary/30 hover:shadow-md transition-all"
              >
                <div className="text-2xl sm:text-3xl font-saira font-extrabold text-primary mb-1">
                  <AnimatedStatText text={metric.value} />
                </div>
                <div className="text-sm font-saira font-bold text-slate-900 mb-1">
                  {metric.label}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Main Case Study Narrative + Sticky Technical Sidebar */}
      <section className="pt-8 sm:pt-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left 8 Columns: Case Study Narrative */}
            <div className="lg:col-span-8 space-y-10 min-w-0">
              {/* Executive Overview */}
              <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
                <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-primary" />
                  Project Overview
                </div>
                <h2 className="text-2xl sm:text-3xl font-saira font-bold text-slate-900 mb-4">
                  Building {project.shortTitle} Under Believers Software
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Challenge & Solution Pair */}
              <div className="grid grid-cols-1 gap-6">
                {/* Challenge */}
                <div className="p-6 sm:p-8 rounded-3xl bg-rose-50/40 border border-rose-200/60">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-[11px] font-mono font-bold uppercase tracking-wider mb-4">
                    <AlertCircle className="w-3.5 h-3.5" />
                    The Challenge
                  </div>
                  <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-3">
                    {project.challenge.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {project.challenge.description}
                  </p>
                  <ul className="space-y-2.5">
                    {project.challenge.painPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solution */}
                <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50/40 border border-emerald-200/70">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-mono font-bold uppercase tracking-wider mb-4">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Our Solution
                  </div>
                  <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-3">
                    {project.solution.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {project.solution.description}
                  </p>
                  <ul className="space-y-3">
                    {project.solution.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Key Features & Capabilities */}
              <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
                <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-primary" />
                  Engineered Capabilities
                </div>
                <h2 className="text-2xl sm:text-3xl font-saira font-bold text-slate-900 mb-6">
                  Key Features Delivered
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {project.keyFeatures.map((feature, idx) => (
                    <div
                      key={feature.title}
                      className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 hover:border-primary/30 hover:bg-white transition-all"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="text-base font-saira font-bold text-slate-900 mb-1.5">
                        {feature.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Execution Process */}
              <div className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
                <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-primary" />
                  How We Built It
                </div>
                <h2 className="text-2xl sm:text-3xl font-saira font-bold text-slate-900 mb-6">
                  Design-to-Deployment Workflow
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.processSteps.map((step) => (
                    <div
                      key={step.phase}
                      className="p-5 rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50/80"
                    >
                      <span className="inline-block font-mono text-xs font-extrabold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md mb-3">
                        PHASE {step.phase}
                      </span>
                      <h3 className="text-base font-saira font-bold text-slate-900 mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {step.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 4 Columns: Sticky Technical Spec & Conversion Sidebar */}
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                {/* Tech Stack Card */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-primary mb-4">
                    <Code2 className="w-4 h-4" />
                    <span>Technology Stack</span>
                  </div>
                  <div className="space-y-3">
                    {project.techStack.map((tech) => (
                      <div
                        key={tech.name}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between gap-3"
                      >
                        <span className="text-sm font-saira font-bold text-slate-900">
                          {tech.name}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 text-right">
                          {tech.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables Checklist Card */}
                <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-primary mb-4">
                    <Wrench className="w-4 h-4" />
                    <span>Scope &amp; Deliverables</span>
                  </div>
                  <ul className="space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dark Conversion Sidebar CTA */}
                <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white border border-slate-800 relative overflow-hidden shadow-xl">
                  <div className="absolute -top-12 -right-12 w-40 h-40 bg-primary/25 rounded-full blur-2xl pointer-events-none" />
                  <div className="relative z-10 space-y-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/20 border border-primary/35 text-[10px] font-mono font-bold uppercase tracking-widest text-primary">
                      <Globe className="w-3 h-3" />
                      Want Results Like This?
                    </span>
                    <h3 className="text-xl font-saira font-bold leading-snug">
                      Build Your Next Project With Believers Software
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Share your goals and we&apos;ll prepare a tailored architecture roadmap, timeline, and transparent quote within 24 hours.
                    </p>
                    <div className="space-y-2.5 pt-1">
                      <Link
                        href={`/get-a-proposal?project=${encodeURIComponent(project.shortTitle)}`}
                        className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-[#ff5d47] text-white text-xs font-saira font-extrabold uppercase tracking-wider shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2"
                      >
                        <span>Request a Free Proposal</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-saira font-bold transition-colors flex items-center justify-center gap-2"
                        >
                          <span>Explore Live Website</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* Full Visual Walkthrough Screenshot Gallery + Mobile Frame */}
      <section className="mt-16 sm:mt-20">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-2 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Visual Walkthrough
              </div>
              <h2 className="text-2xl sm:text-4xl font-saira font-bold text-slate-900">
                Interface Screenshots &amp; Responsive Craft
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-500">
              Click any screen to inspect fullscreen
            </p>
          </div>

          <CaseStudyScreenshotGallery
            title={project.shortTitle}
            gallery={project.gallery}
            mobileImage={project.mobileImage}
          />
        </Container>
      </section>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="mt-20 pt-14 border-t border-slate-200">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-bold text-primary uppercase tracking-widest block mb-1">
                  More From Believers Software
                </span>
                <h2 className="text-2xl sm:text-3xl font-saira font-bold text-slate-900">
                  Explore Related Case Studies
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-primary hover:text-[#ff5d47] transition-colors"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <ProjectCard key={rel.slug} project={rel} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
