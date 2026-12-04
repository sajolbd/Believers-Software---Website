"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Container from "components/shared/Container";
import { AnimatedStatText } from "components/shared/AnimatedNumber";
import {
  ArrowRight,
  CheckCircle2,
  Code,
  Layers,
  Zap,
  Search,
  ShieldCheck,
  Palette,
  Sparkles,
  Layout,
  Gauge,
  Compass,
  Smartphone,
  Accessibility,
  Component,
  MessageCircle,
  Phone,
  Plus,
  Minus,
  FileCode2,
  Globe,
  ShoppingCart,
  GraduationCap,
  Rocket,
  Briefcase,
  DollarSign,
  TrendingUp,
  Check,
  Sliders,
} from "lucide-react";

const heroChips = ["React", "Next.js", "WordPress", "WooCommerce", "Figma"];

const heroStats = [
  { value: "95+", label: "Core Web Vitals" },
  { value: "100%", label: "Code ownership" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "+140%", label: "Organic traffic in 6 months" },
  { value: "99.9%", label: "Uptime on maintained sites" },
];

const trustPoints = [
  "Free consultation, no obligation",
  "Fixed scope, price and delivery date",
  "Own your code, content and CMS",
  "Month-to-month support, no lock-in",
];

const heroSteps = [
  {
    title: "1. Tell us your goals",
    desc: "Share your project in a short call or message.",
  },
  {
    title: "2. Get your quote in 1 day",
    desc: "Clear scope, price and timeline before you sign.",
  },
  {
    title: "3. We design, build, launch",
    desc: "Reviewed with you at every stage.",
  },
];

const overviewCards = [
  {
    title: "Custom UI/UX design",
    desc: "Wireframes and visual design built around your brand and customers, never a recycled template.",
    icon: <Palette className="w-5 h-5 text-primary" />,
    accent: "from-primary/15 via-orange-500/10 to-transparent border-primary/25",
  },
  {
    title: "Built for speed",
    desc: "Performance and Core Web Vitals are optimized before launch, not patched afterward.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
    accent: "from-amber-500/15 via-orange-400/10 to-transparent border-amber-500/25",
  },
  {
    title: "SEO-ready",
    desc: "Clean structure, schema and fast rendering so Google can find and rank your pages.",
    icon: <Search className="w-5 h-5 text-indigo-500" />,
    accent: "from-indigo-500/15 via-blue-500/10 to-transparent border-indigo-500/25",
  },
  {
    title: "Security included",
    desc: "Hardening, SSL and login protection ship as standard on every WordPress site.",
    icon: <ShieldCheck className="w-5 h-5 text-[#3FC7B0]" />,
    accent: "from-[#3FC7B0]/15 via-emerald-500/10 to-transparent border-[#3FC7B0]/25",
  },
];

const customDesignCards = [
  {
    title: "Unique brand-led design",
    desc: "Original layouts, typography, colors and illustration style that make your site impossible to confuse with a competitor's.",
    icon: <Sparkles className="w-5 h-5 text-primary" />,
  },
  {
    title: "Custom UI/UX and user flows",
    desc: "We map how visitors move from landing to enquiry or purchase, then design each step to remove friction.",
    icon: <Compass className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Web apps and dashboards",
    desc: "Customer portals, SaaS interfaces, calculators, booking tools and data dashboards with a clean, usable design.",
    icon: <Layout className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Design system",
    desc: "A reusable component library so new pages stay consistent and are quicker to build.",
    icon: <Component className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Motion and interaction",
    desc: "Purposeful animation and micro-interactions that guide users without slowing the page down.",
    icon: <Sliders className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "Fast by architecture",
    desc: "Server-side rendering and optimized assets for sub-second loads and 95+ Core Web Vitals.",
    icon: <Gauge className="w-5 h-5 text-emerald-500" />,
  },
];

const customFitChecklist = [
  "Need features that WordPress themes and plugins cannot handle cleanly",
  "Want a distinctive brand presence that stands out in a crowded market",
  "Are building a SaaS product, portal or web application",
  "Expect high traffic and need maximum performance and control",
];

const wordpressCards = [
  {
    title: "Custom theme design",
    desc: "A unique layout system, typography and component library instead of an off-the-shelf theme with your logo dropped in.",
    icon: <Palette className="w-5 h-5 text-primary" />,
  },
  {
    title: "Page-builder or block-based",
    desc: "Reusable blocks and templates so editors can add pages without breaking the layout.",
    icon: <Layers className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "WooCommerce store design",
    desc: "Product pages, cart and checkout designed for mobile shoppers and fewer abandoned carts.",
    icon: <ShoppingCart className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Editor training",
    desc: "A walkthrough so your staff can update content, images and menus without a developer.",
    icon: <GraduationCap className="w-5 h-5 text-amber-500" />,
  },
];

const includedServices = [
  {
    title: "Website design",
    icon: <Palette className="w-5 h-5 text-primary" />,
    items: [
      "UI/UX design in Figma before any code",
      "Mobile-first responsive layouts",
      "Brand-aligned visuals and components",
    ],
  },
  {
    title: "Custom website design",
    icon: <Code className="w-5 h-5 text-[#3FC7B0]" />,
    items: [
      "Bespoke design built in React and Next.js",
      "Dashboards and SaaS interfaces",
      "REST and third-party API integrations",
    ],
  },
  {
    title: "WordPress website design",
    icon: <Globe className="w-5 h-5 text-indigo-500" />,
    items: [
      "Custom theme design and templates",
      "WooCommerce store design",
      "Content editing made simple",
    ],
  },
  {
    title: "Launch and handover",
    icon: <Rocket className="w-5 h-5 text-amber-500" />,
    items: [
      "Cross-device testing and speed checks",
      "SEO fundamentals configured",
      "Full ownership of code, content and CMS",
    ],
  },
];

const designPrinciples = [
  {
    title: "Clear message above the fold",
    desc: "Visitors should know what you offer, who it is for and what to do next without scrolling.",
    icon: <Sparkles className="w-5 h-5 text-primary" />,
  },
  {
    title: "Structure that guides",
    desc: "Page hierarchy, spacing and navigation that lead the eye toward your call to action.",
    icon: <Compass className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Trust signals in the right place",
    desc: "Reviews, case studies, certifications and contact details placed where doubt appears.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Mobile first",
    desc: "Most traffic arrives on phones, so we design small screens first and scale up.",
    icon: <Smartphone className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Accessible by default",
    desc: "Readable contrast, keyboard navigation and clear labels, which also help SEO.",
    icon: <Accessibility className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Consistent system",
    desc: "Reusable components keep new pages on-brand as your site grows.",
    icon: <Component className="w-5 h-5 text-rose-500" />,
  },
];

const performanceBullets = [
  {
    label: "Core Web Vitals:",
    text: "we target 95+ scores by controlling image weight, fonts, scripts and layout shift.",
  },
  {
    label: "Technical SEO:",
    text: "clean URL structure, heading hierarchy, XML sitemap, canonical tags and schema markup.",
  },
  {
    label: "Page templates for search:",
    text: "service, location and blog templates designed to hold keyword-focused content.",
  },
  {
    label: "Analytics ready:",
    text: "Google Analytics 4, Search Console and conversion tracking connected at launch.",
  },
  {
    label: "Redesign safety:",
    text: "if you already rank, we map old URLs with 301 redirects so you keep your traffic.",
  },
];

const comparisonRows = [
  {
    factor: "Best for",
    wordpress: "Business sites, blogs, stores",
    nextjs: "Web apps, dashboards, SaaS",
  },
  {
    factor: "Editing content",
    wordpress: "Easy for non-technical staff",
    nextjs: "Needs a CMS or developer",
  },
  {
    factor: "Launch speed",
    wordpress: "Faster",
    nextjs: "Longer, more tailored",
  },
  {
    factor: "Flexibility",
    wordpress: "High with plugins",
    nextjs: "Maximum",
  },
  {
    factor: "Upkeep",
    wordpress: "Updates and security needed",
    nextjs: "Lower surface area",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery & strategy",
    desc: "Goals, customers, competitors, site map and success metrics, agreed in writing.",
  },
  {
    num: "02",
    title: "Wireframes & design",
    desc: "Page layouts first, then full visual design, reviewed with you before development.",
  },
  {
    num: "03",
    title: "Development",
    desc: "Built in WordPress or JavaScript with SEO and security included.",
  },
  {
    num: "04",
    title: "Content & testing",
    desc: "Content loaded, forms tested, cross-device and speed checks completed.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "Final review, redirects, analytics and go-live with no surprises.",
  },
  {
    num: "06",
    title: "Growth",
    desc: "Ongoing SEO, marketing and security monitoring after launch.",
  },
];

const deliverables = [
  "Approved design files and a reusable component library",
  "The complete, tested website, live on your hosting",
  "Full ownership of domain, hosting, code, content and CMS login",
  "Analytics, Search Console and tracking configured",
  "Editor training and a short how-to guide for your team",
  "Security hardening, backups and SSL in place",
];

const pricingFactors = [
  {
    title: "Number of pages",
    desc: "Template pages cost less than unique layouts.",
    icon: <Layers className="w-5 h-5 text-primary" />,
  },
  {
    title: "Custom functionality",
    desc: "Bookings, portals, calculators and API integrations add build time.",
    icon: <FileCode2 className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "E-commerce",
    desc: "Product volume, payment gateways and shipping rules.",
    icon: <ShoppingCart className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Content and migration",
    desc: "Writing, imagery and moving existing content.",
    icon: <DollarSign className="w-5 h-5 text-amber-500" />,
  },
];

const recentProjects = [
  {
    title: "SaaS dashboard",
    desc: "A slow legacy app rebuilt in React and Next.js. Load time now under 1.5 seconds.",
    icon: <Zap className="w-5 h-5 text-primary" />,
  },
  {
    title: "WooCommerce rebuild",
    desc: "A plugin-heavy store redesigned on a lean theme. Pages are 62% faster.",
    icon: <ShoppingCart className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Local service SEO",
    desc: "Restructured site that moved from page three to page one, with +140% organic traffic in 6 months.",
    icon: <TrendingUp className="w-5 h-5 text-indigo-500" />,
  },
];

const industryTags = [
  "E-commerce & Retail",
  "SaaS & Startups",
  "Local Services",
  "Healthcare & Clinics",
  "Professional Services",
  "Education & Nonprofits",
  "Real Estate",
  "Hospitality & Travel",
];

const toolTags = [
  "WordPress",
  "WooCommerce",
  "React",
  "Next.js",
  "Node.js",
  "Figma",
  "REST APIs",
  "GA4",
  "Search Console",
];

const engagementModels = [
  {
    title: "One-Time Build",
    desc: "Fixed scope, price and timeline. Full ownership on handover.",
    icon: <Rocket className="w-6 h-6 text-primary" />,
    featured: false,
  },
  {
    title: "Build + Growth Retainer",
    desc: "Your site, then monthly SEO, marketing and security. Month-to-month, no lock-in.",
    icon: <TrendingUp className="w-6 h-6 text-primary" />,
    featured: true,
  },
  {
    title: "Recovery & Support",
    desc: "Existing site? Cleanup, hardening, SEO reset or maintenance with no rebuild.",
    icon: <ShieldCheck className="w-6 h-6 text-[#3FC7B0]" />,
    featured: false,
  },
];

const faqs = [
  {
    q: "What does a website design and development company do?",
    a: "It plans, designs, builds and launches your website. At Believers Software that covers UI/UX design, WordPress or JavaScript build, speed optimization, SEO fundamentals and security.",
  },
  {
    q: "What is the difference between website design and website development?",
    a: "Design is how the site looks and how visitors move through it. Development is the code that makes it work. We handle both so they stay aligned.",
  },
  {
    q: "Should I choose WordPress or a JavaScript website?",
    a: "WordPress suits sites your team edits itself. Custom JavaScript suits web apps and dashboards. See the comparison above.",
  },
  {
    q: "How long does a website take?",
    a: "It depends on scope. You get a clear delivery date during discovery, before any contract is signed.",
  },
  {
    q: "Will I own my website?",
    a: "Yes. Domain, hosting, code, content and CMS login stay in your name.",
  },
  {
    q: "Will a redesign hurt my Google rankings?",
    a: "Not if it is planned properly. We map old URLs with 301 redirects and preserve ranking content.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. We are based in Dhaka and take remote projects worldwide.",
  },
];

export default function WebDevServicePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="min-h-screen bg-[#FCFDFD] text-slate-900 relative overflow-hidden">
      {/* ================= HERO SECTION ================= */}
      <header className="relative bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white py-14 sm:py-16 lg:py-20 overflow-hidden border-b border-slate-800">
        {/* Ambient Brand Glows */}
        <div className="hidden md:block absolute top-[-15%] right-[-5%] w-[560px] h-[560px] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-[-20%] left-[-8%] w-[460px] h-[460px] rounded-full bg-[#3FC7B0]/15 blur-[110px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/35 text-primary font-mono text-xs font-bold uppercase tracking-widest mb-5">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Service 01 · Website Design &amp; Development</span>
              </div>

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-saira font-bold text-white leading-[1.14] tracking-tight mb-5">
                Website Design and Development Company for WordPress and Custom JavaScript Websites
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is a website design company and website development company in one accountable team. We design conversion-focused WordPress websites and build custom JavaScript sites that are fast, secure and ready to rank.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <Link
                  href="/get-a-proposal"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/8801716878931"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 hover:border-primary/60 text-white transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#25d366]" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  href="/#portfolio"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 hover:border-white/50 text-white transition-all"
                >
                  <span>See Our Work</span>
                </Link>
              </div>

              {/* Tech Chips */}
              <div className="flex flex-wrap items-center gap-2">
                {heroChips.map((chip) => (
                  <span
                    key={chip}
                    className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-white/5 border border-white/15 text-slate-200 hover:border-primary/50 hover:text-white transition-colors"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5">
              <figure className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900/60 shadow-2xl shadow-black/40 p-2">
                <div className="rounded-2xl overflow-hidden bg-slate-950">
                  <Image
                    src="/images/services/hero-website-design.webp"
                    width={840}
                    height={640}
                    alt="Website design and development company team building a website"
                    priority
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>

          {/* 6 Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4 mt-10 sm:mt-12">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/10 hover:border-primary/45 p-4 transition-colors"
              >
                <b className="block font-saira font-bold text-2xl sm:text-[26px] text-primary leading-tight mb-1">
                  <AnimatedStatText text={stat.value} />
                </b>
                <span className="text-xs sm:text-[13px] text-slate-300 leading-snug block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* 4 Trust Points */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-xs sm:text-sm text-slate-100"
              >
                <Check className="w-4 h-4 text-primary shrink-0 stroke-[3]" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          {/* 3 Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
            {heroSteps.map((step) => (
              <div
                key={step.title}
                className="border-l-[3px] border-primary pl-4 py-1"
              >
                <b className="block font-saira font-bold text-white text-sm sm:text-base mb-0.5">
                  {step.title}
                </b>
                <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {step.desc}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </header>

      {/* ================= SECTION 1: OVERVIEW ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Overview
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-5">
              What a Website Design and Development Company Should Actually Deliver
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-4">
              A website is one of the few business assets you own outright online. It has to look credible in the first three seconds, load quickly on a phone, explain what you do, and make the next step obvious. Many agencies treat design as decoration and development as plumbing, handled by different people who never talk to each other.
            </p>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              As a website design and development company, we run both disciplines from one roadmap. The designer knows what the developer can build, the developer knows why each design decision was made, and SEO and security are planned in from the start. You get one team to hold accountable, and a site your own staff can manage after handover.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {overviewCards.map((card) => (
              <div
                key={card.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div
                  className={`w-12 h-12 rounded-2xl border bg-gradient-to-br ${card.accent} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  {card.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2.5">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= SECTION 2: CUSTOM WEBSITE DESIGN ================= */}
      <section
        id="custom"
        className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Custom Website Design
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                Custom Website Design Built Around Your Business, Not a Template
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                When your business needs something a theme cannot give you, a custom website design is the right route. We design every page from a blank canvas around your brand, your customers and your goals, then build it in React and Next.js for speed, flexibility and strong SEO.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/custom-website-design.webp"
                    width={720}
                    height={560}
                    alt="Custom website design wireframes and UI layout"
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {customDesignCards.map((card) => (
              <div
                key={card.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Checklist Callout */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 border-l-4 border-l-primary shadow-sm">
            <h3 className="text-xl font-saira font-bold text-slate-900 mb-4">
              Custom design is a good fit if you…
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {customFitChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 font-medium"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Band */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Need a custom website design?
              </h3>
              <p className="text-sm text-slate-300">
                Tell us what you are building and get a quote within 1 business day.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <Link
                href="/get-a-proposal"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/8801716878931"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25d366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 3: WORDPRESS WEBSITE DESIGN ================= */}
      <section
        id="wordpress"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                WordPress Website Design
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                WordPress Website Design That Your Team Can Actually Manage
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                WordPress powers a large share of the web because it is flexible, familiar and easy to edit. Its weakness is that most WordPress sites look like their purchased theme and carry dozens of unneeded plugins. Our WordPress website design service avoids both problems: the design is made for your brand first, then applied to a lean, editable build.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/wordpress-website-design.webp"
                    width={720}
                    height={560}
                    alt="WordPress website design on desktop and mobile"
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {wordpressCards.map((card) => (
              <div
                key={card.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA Band */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#3FC7B0]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Want a WordPress website designed for your brand?
              </h3>
              <p className="text-sm text-slate-300">
                Get a design plan and fixed-price quote, no obligation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <Link
                href="/get-a-proposal"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+8801716878931"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 4: WHAT'S INCLUDED ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              What&apos;s Included
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Website Design and Development Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {includedServices.map((svc) => (
              <div
                key={svc.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {svc.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 mb-4 group-hover:text-primary transition-colors">
                  {svc.title}
                </h3>
                <ul className="space-y-3">
                  {svc.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-600 leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= SECTION 5: DESIGN PRINCIPLES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Design Principles
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              How We Design Websites That Turn Visitors Into Enquiries
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {designPrinciples.map((item) => (
              <div
                key={item.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= SECTION 6: PERFORMANCE & SEO ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Performance &amp; SEO
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                Speed, Core Web Vitals and SEO Built Into the Design
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Speed and search visibility are decided long before launch. Heavy images, bloated page builders and plugin overload are design and build choices, so we make the right ones early.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/core-web-vitals.webp"
                    width={600}
                    height={460}
                    alt="Core Web Vitals score on Google PageSpeed Insights"
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
            <ul className="space-y-4">
              {performanceBullets.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>
                    <b className="text-slate-900 font-bold">{item.label}</b> {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 7: PLATFORM COMPARISON ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Choosing the Right Platform
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              WordPress or Custom JavaScript? A Plain Comparison
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200/90 shadow-sm bg-white">
            <table className="w-full text-left border-collapse text-sm sm:text-base">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-4 px-5 sm:px-6 font-saira font-bold border-b border-slate-800">
                    Factor
                  </th>
                  <th className="py-4 px-5 sm:px-6 font-saira font-bold border-b border-slate-800">
                    WordPress
                  </th>
                  <th className="py-4 px-5 sm:px-6 font-saira font-bold border-b border-slate-800 text-primary">
                    Custom JavaScript (Next.js)
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={row.factor}
                    className={`border-b border-slate-100 last:border-none ${
                      idx % 2 === 1 ? "bg-slate-50/60" : "bg-white"
                    }`}
                  >
                    <td className="py-4 px-5 sm:px-6 font-saira font-bold text-slate-900">
                      {row.factor}
                    </td>
                    <td className="py-4 px-5 sm:px-6 text-slate-600">
                      {row.wordpress}
                    </td>
                    <td className="py-4 px-5 sm:px-6 text-slate-800 font-medium">
                      {row.nextjs}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl">
            We recommend after learning your goals, not before. Many clients use WordPress for the marketing site and JavaScript for the product.
          </p>
        </Container>
      </section>

      {/* ================= SECTION 8: OUR PROCESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              How Our Website Design and Development Projects Run
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="group p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <span className="absolute -bottom-3 -right-2 font-mono font-bold text-5xl text-slate-100 group-hover:text-primary/10 transition-colors select-none pointer-events-none">
                  {step.num}
                </span>
                <span className="inline-block font-mono text-xs font-extrabold tracking-widest px-2.5 py-1 rounded-lg bg-primary/10 text-primary mb-4">
                  {step.num}
                </span>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2 relative z-10">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed relative z-10">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Band */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Ready to start discovery?
              </h3>
              <p className="text-sm text-slate-300">
                Book a free consultation and get a clear delivery date upfront.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <Link
                href="/get-a-proposal"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/8801716878931"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25d366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 9: WHAT YOU RECEIVE ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              What You Receive
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Deliverables at Handover
            </h2>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#FCFDFD] border border-slate-200/90 shadow-sm">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-200/70 text-sm sm:text-[15px] font-medium text-slate-800"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 10: PRICING FACTORS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing Factors
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              What Affects the Cost of Website Design and Development
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every project is quoted to its scope. These factors move the price most:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {pricingFactors.map((factor) => (
              <div
                key={factor.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {factor.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {factor.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{factor.desc}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-slate-700 font-medium text-sm sm:text-base">
            You receive a fixed scope, price and delivery date before you sign.
          </p>
        </Container>
      </section>

      {/* ================= SECTION 11: RESULTS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Results
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Recent Website Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentProjects.map((project) => (
              <div
                key={project.title}
                className="group p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-5 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {project.icon}
                </div>
                <h3 className="text-xl font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2.5">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  <AnimatedStatText text={project.desc} />
                </p>
              </div>
            ))}
          </div>

          {/* CTA Band */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Want results like these?
              </h3>
              <p className="text-sm text-slate-300">
                See more projects or tell us about yours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <Link
                href="/get-a-proposal"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                <Briefcase className="w-4 h-4 text-primary" />
                <span>View Portfolio</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 12: INDUSTRIES & TOOLS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Industries &amp; Tools
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Websites for Businesses Like Yours
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {industryTags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full bg-white border border-slate-200/90 text-sm font-semibold text-slate-800 shadow-xs hover:border-primary/40 hover:text-primary transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {toolTags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full bg-slate-900 text-slate-100 border border-slate-800 text-xs sm:text-sm font-mono font-semibold hover:border-primary/60 hover:text-primary transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 13: ENGAGEMENT MODELS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Engagement Models
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Work With Us the Way That Suits You
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagementModels.map((model) => (
              <div
                key={model.title}
                className={`group p-6 sm:p-8 rounded-3xl bg-white border transition-all duration-300 relative overflow-hidden hover:shadow-xl hover:-translate-y-1 ${
                  model.featured
                    ? "border-primary/50 shadow-md shadow-primary/5"
                    : "border-slate-200/80 shadow-xs hover:border-primary/40"
                }`}
              >
                {model.featured && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-orange-500 to-amber-500" />
                )}
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  {model.icon}
                </div>
                <h3 className="text-xl font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2.5">
                  {model.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {model.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= SECTION 14: FAQ ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-white to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              FAQ
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Website Design and Development Company FAQs
            </h2>
          </div>

          <div className="max-w-4xl flex flex-col gap-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-white border-primary/40 shadow-lg shadow-primary/5"
                      : "bg-white border-slate-200/80 hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="flex justify-between items-center w-full text-left font-saira font-bold text-slate-900 text-sm xs:text-base sm:text-lg p-4 sm:p-6 hover:text-primary transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start sm:items-center gap-3 pr-3">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 text-slate-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors shrink-0">
                        #0{idx + 1}
                      </span>
                      <span className="leading-snug">{faq.q}</span>
                    </div>
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-primary text-white border-primary rotate-180"
                          : "bg-slate-50 border-slate-200 text-slate-500 group-hover:border-primary/40 group-hover:text-primary"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 sm:px-6 sm:pb-6 border-t border-slate-100">
                          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed pt-4">
                            {faq.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ================= SECTION 15: FINAL CTA ================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white relative overflow-hidden">
        <div className="hidden md:block absolute top-[-20%] right-[10%] w-[420px] h-[420px] rounded-full bg-primary/20 blur-[110px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-[-20%] left-[10%] w-[380px] h-[380px] rounded-full bg-[#3FC7B0]/15 blur-[110px] pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-saira font-bold text-white leading-[1.18] tracking-tight mb-4">
            Ready to Work With a Website Design and Development Company You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Tell us about your project. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/get-a-proposal"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+8801716878931"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>Call +880 1716 878931</span>
            </a>
          </div>

          <p className="mt-7 text-sm text-slate-400 font-mono">
            hello@believerssoftware.com · House No 1787, Merul Badda, Dhaka 1212
          </p>
        </Container>
      </section>

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/8801716878931"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed right-4 bottom-5 z-40 inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1fb858] text-white font-saira font-bold text-sm px-5 py-3 rounded-full shadow-lg shadow-black/25 hover:scale-105 active:scale-95 transition-all"
      >
        <MessageCircle className="w-4 h-4 fill-current" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
