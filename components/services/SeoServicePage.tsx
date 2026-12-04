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
  Check,
  Search,
  Sparkles,
  MessageCircle,
  Phone,
  Plus,
  Minus,
  Settings,
  FileText,
  PenTool,
  MapPin,
  ShoppingCart,
  Link2,
  ClipboardCheck,
  BarChart3,
  Globe,
  Zap,
  Code2,
  ShieldCheck,
  Building2,
  Star,
  TrendingUp,
  Target,
  Activity,
  ListChecks,
  Compass,
  Wrench,
  Award,
  Unlock,
  Briefcase,
  Layers,
  Gauge,
  Rocket,
  Repeat,
} from "lucide-react";

const heroChips = ["Technical SEO", "Local SEO", "Content SEO", "Link building"];

const heroStats = [
  { value: "+140%", label: "Organic traffic in 6 months" },
  { value: "95+", label: "Core Web Vitals" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "100%", label: "Ownership of your accounts" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free SEO audit, no obligation",
  "Honest, white-hat methods only",
  "Plain-language monthly reports",
  "Month-to-month, no lock-in",
];

const heroSteps = [
  {
    title: "1. Free audit",
    desc: "We review your site and competitors.",
  },
  {
    title: "2. Clear plan",
    desc: "Prioritized roadmap and quote in 1 day.",
  },
  {
    title: "3. Fix, grow, report",
    desc: "Work shipped and results shown monthly.",
  },
];

const auditChecklist = [
  {
    label: "Technical health:",
    text: "crawl errors, indexing, speed and Core Web Vitals",
  },
  {
    label: "On-page review:",
    text: "titles, headings, content gaps and internal links",
  },
  {
    label: "Keyword opportunities:",
    text: "terms you could rank for and where competitors lead",
  },
  {
    label: "Backlink check:",
    text: "authority, risky links and link gaps",
  },
  {
    label: "Priority action plan:",
    text: "quick wins first, then longer-term work",
  },
];

const auditNeedOptions = [
  "SEO audit and action plan",
  "Monthly SEO service",
  "Local SEO",
  "E-commerce SEO",
  "Website redesign with SEO",
];

const coreSeoServices = [
  {
    title: "Technical SEO",
    desc: "Crawlability, indexing, site speed, Core Web Vitals, structured data and clean site architecture.",
    icon: <Settings className="w-5 h-5 text-primary" />,
  },
  {
    title: "On-page SEO",
    desc: "Keyword mapping, titles, meta descriptions, headings, internal links and content optimization for each page.",
    icon: <FileText className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Content SEO",
    desc: "Topic research and search-focused pages and articles that match what your customers actually search for.",
    icon: <PenTool className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Local SEO",
    desc: 'Google Business Profile, local citations, location pages and review strategy to win "near me" searches.',
    icon: <MapPin className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "E-commerce SEO",
    desc: "Category and product page optimization, faceted navigation, schema and duplicate-content control.",
    icon: <ShoppingCart className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Link building",
    desc: "Earned, relevant links from real sites, never paid link schemes or private blog networks.",
    icon: <Link2 className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "SEO audit",
    desc: "A full review of technical, content and backlink issues, ranked by impact and effort.",
    icon: <ClipboardCheck className="w-5 h-5 text-blue-500" />,
  },
  {
    title: "SEO reporting",
    desc: "Plain-language monthly reports tied to traffic, leads and conversions.",
    icon: <BarChart3 className="w-5 h-5 text-purple-500" />,
  },
];

const technicalSeoCards = [
  {
    title: "Crawl and index control",
    desc: "robots.txt, XML sitemaps, canonical tags and fixing pages Google cannot reach.",
    icon: <Globe className="w-5 h-5 text-primary" />,
  },
  {
    title: "Site speed",
    desc: "Image weight, scripts, fonts and caching tuned for 95+ Core Web Vitals.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Structured data",
    desc: "Schema markup for services, FAQs, reviews, products and local business.",
    icon: <Code2 className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Mobile and security",
    desc: "Responsive layouts, HTTPS and clean redirects so nothing leaks traffic.",
    icon: <ShieldCheck className="w-5 h-5 text-[#3FC7B0]" />,
  },
];

const onPageChecklist = [
  {
    label: "Keyword research:",
    text: "commercial, local and informational terms grouped by intent and difficulty.",
  },
  {
    label: "Keyword mapping:",
    text: "one primary topic per page, so your pages stop competing with each other.",
  },
  {
    label: "Page optimization:",
    text: "title tags, meta descriptions, headings, image alt text and internal links.",
  },
  {
    label: "Content plan:",
    text: "new service pages, location pages and articles prioritized by traffic and lead potential.",
  },
  {
    label: "Content refresh:",
    text: "updating thin or outdated pages that are close to page one.",
  },
];

const localSeoCards = [
  {
    title: "Google Business Profile",
    desc: "Complete, accurate and active profile with the right categories, services, photos and posts.",
    icon: <Building2 className="w-5 h-5 text-primary" />,
  },
  {
    title: "Local citations",
    desc: "Consistent name, address and phone details across directories that matter.",
    icon: <ClipboardCheck className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Location pages",
    desc: "Unique, useful pages for each area you serve, not copied templates.",
    icon: <MapPin className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Reviews",
    desc: "A simple process for requesting and replying to reviews that build trust and rankings.",
    icon: <Star className="w-5 h-5 text-amber-500" />,
  },
];

const linkBuildingItems = [
  "Backlink audit and removal of risky links where needed",
  "Digital PR, guest content and industry directory placements",
  "Link-worthy assets such as guides, tools and research",
  "Competitor link gap analysis to find realistic opportunities",
];

const processSteps = [
  {
    num: "01",
    title: "Audit & discovery",
    desc: "Technical, content and competitor analysis, plus goals and conversion tracking.",
  },
  {
    num: "02",
    title: "Strategy",
    desc: "A prioritized roadmap with keyword targets, pages and quick wins.",
  },
  {
    num: "03",
    title: "Implementation",
    desc: "Technical fixes, on-page work and content shipped in the first weeks.",
  },
  {
    num: "04",
    title: "Authority building",
    desc: "Ongoing link earning and local signals.",
  },
  {
    num: "05",
    title: "Report & refine",
    desc: "Monthly reporting and adjustments based on what the data shows.",
  },
];

const reportingCards = [
  {
    title: "Organic traffic",
    desc: "Visits from search, by page and by topic.",
    icon: <TrendingUp className="w-5 h-5 text-primary" />,
  },
  {
    title: "Keyword movement",
    desc: "Positions for the terms that matter to revenue.",
    icon: <Search className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Leads and conversions",
    desc: "Calls, forms and sales traced back to organic search.",
    icon: <Target className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Technical health",
    desc: "Speed, indexing and error trends over time.",
    icon: <Activity className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Work completed",
    desc: "Exactly what was done this month and why.",
    icon: <ListChecks className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Next steps",
    desc: "Clear priorities for the following month.",
    icon: <Compass className="w-5 h-5 text-rose-500" />,
  },
];

const whyUsCards = [
  {
    title: "We fix the site too",
    desc: "Design and development under one roof means technical SEO issues get solved, not just reported.",
    icon: <Wrench className="w-5 h-5 text-primary" />,
  },
  {
    title: "Honest methods",
    desc: "No paid link schemes, no keyword stuffing, no guarantees we cannot keep.",
    icon: <Award className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Plain-language reporting",
    desc: "You always know what was done, what changed and what is next.",
    icon: <BarChart3 className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "No lock-in",
    desc: "Month-to-month retainers and full ownership of your site, content and accounts.",
    icon: <Unlock className="w-5 h-5 text-amber-500" />,
  },
];

const resultItems = [
  {
    image: "/images/services/seo/result-local-service.webp",
    alt: "SEO results for a local service business",
    title: "Local service business",
    desc: "Restructured site moved from page three to page one, with +140% organic traffic in 6 months.",
  },
  {
    image: "/images/services/seo/result-woocommerce.webp",
    alt: "SEO results for a WooCommerce store",
    title: "WooCommerce store",
    desc: "Plugin-heavy store rebuilt on a lean theme. Pages are 62% faster, helping rankings and checkout.",
  },
  {
    image: "/images/services/seo/result-saas.webp",
    alt: "SEO results for a SaaS website",
    title: "SaaS website",
    desc: "Rebuilt in Next.js with clean technical SEO. Load time now under 1.5 seconds.",
  },
];

const pricingFactors = [
  {
    title: "Site size",
    desc: "Number of pages and technical complexity.",
    icon: <Layers className="w-5 h-5 text-primary" />,
  },
  {
    title: "Competition",
    desc: "How strong the sites you are competing against are.",
    icon: <Gauge className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Goals and locations",
    desc: "National, local or multi-city targets.",
    icon: <MapPin className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Content needs",
    desc: "How much new content and link building is required.",
    icon: <PenTool className="w-5 h-5 text-amber-500" />,
  },
];

const industryTags = [
  "E-commerce & Retail",
  "SaaS & Startups",
  "Local Services",
  "Healthcare & Clinics",
  "Professional Services",
  "Education",
  "Real Estate",
  "Hospitality & Travel",
];

const toolTags = [
  "Google Analytics 4",
  "Search Console",
  "Google Business Profile",
  "Schema.org",
  "PageSpeed Insights",
];

const engagementModels = [
  {
    title: "One-Time SEO Audit",
    desc: "A full review with a prioritized action plan you can run yourself or hand to us.",
    icon: <ClipboardCheck className="w-6 h-6 text-primary" />,
    featured: false,
  },
  {
    title: "Monthly SEO Retainer",
    desc: "Ongoing technical, content, local and link work with monthly reporting. Month-to-month.",
    icon: <Repeat className="w-6 h-6 text-primary" />,
    featured: true,
  },
  {
    title: "Website + SEO",
    desc: "New website designed and built SEO-ready from day one, then grown with a retainer.",
    icon: <Rocket className="w-6 h-6 text-[#3FC7B0]" />,
    featured: false,
  },
];

const faqs = [
  {
    q: "What are SEO services?",
    a: "SEO services are the work of improving a website so it ranks higher in search engines and attracts more qualified visitors. They typically include technical fixes, on-page optimization, content, local SEO and link building.",
  },
  {
    q: "What does an SEO company do?",
    a: "An SEO company audits your site, finds what is holding back your rankings, fixes technical issues, optimizes and creates content, builds authority and reports on results.",
  },
  {
    q: "How long does SEO take to work?",
    a: "Technical fixes can show effects within weeks, but meaningful ranking and traffic growth usually takes several months, depending on competition and your starting point.",
  },
  {
    q: "Can you guarantee first-page rankings?",
    a: "No. Anyone who guarantees a ranking is not being honest, because search engines control results. We commit to doing the right work and showing you the data.",
  },
  {
    q: "How much do your SEO services cost?",
    a: "It depends on your site size, competition and goals. We quote after a free audit so the price matches the real scope.",
  },
  {
    q: "Do you offer local SEO?",
    a: "Yes. Our local SEO service covers Google Business Profile, citations, location pages and reviews.",
  },
  {
    q: "Will I own my accounts and content?",
    a: "Yes. Your website, analytics, Search Console and Business Profile stay in your name. There is no lock-in.",
  },
  {
    q: "Can you fix my website as part of SEO?",
    a: "Yes. Because we also design and develop websites, we can fix speed, structure and code issues directly.",
  },
];

export default function SeoServicePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [need, setNeed] = useState(auditNeedOptions[0]);
  const [goals, setGoals] = useState("");
  const [status, setStatus] = useState<{
    type: "error" | "success";
    name?: string;
    waHref?: string;
    message?: string;
  } | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const handleAuditSubmit = () => {
    const n = fullName.trim();
    const e = email.trim();
    const u = websiteUrl.trim();
    const p = phone.trim();
    const m = goals.trim();

    if (!n || !/^\S+@\S+\.\S+$/.test(e) || !u) {
      setStatus({
        type: "error",
        message: "Please enter your name, a valid email and your website URL.",
      });
      return;
    }

    const body = `Name: ${n}\nEmail: ${e}\nPhone: ${p}\nWebsite: ${u}\nNeed: ${need}\nGoals: ${m}`;
    const safeName = n.replace(/[<>&]/g, "");
    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(`SEO audit request\n${body}`)}`;

    setStatus({
      type: "success",
      name: safeName,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Free SEO Audit Request"
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-[#FCFDFD] text-slate-900 relative overflow-hidden">
      {/* ================= HERO SECTION ================= */}
      <header className="relative bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white py-14 sm:py-16 lg:py-20 overflow-hidden border-b border-slate-800">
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
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/35 text-primary font-mono text-xs font-bold uppercase tracking-widest mb-5">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Service · SEO Services</span>
              </div>

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-saira font-bold text-white leading-[1.14] tracking-tight mb-5">
                SEO Services From an SEO Company That Shows You the Numbers
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Our SEO service combines technical fixes, content, local search and honest link building to bring in customers who are already searching for you. No lock-in and no empty promises.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#audit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free SEO Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/8801716878931"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 hover:border-primary/60 text-white transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#25d366]" />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  href="/#portfolio"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 hover:border-white/50 text-white transition-all"
                >
                  <span>See Our Work</span>
                </Link>
              </div>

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

            <div className="lg:col-span-5">
              <figure className="relative rounded-3xl overflow-hidden border border-white/15 bg-slate-900/60 shadow-2xl shadow-black/40 p-2">
                <div className="rounded-2xl overflow-hidden bg-slate-950">
                  <Image
                    src="/images/services/seo/hero-seo-services.webp"
                    width={840}
                    height={640}
                    alt="SEO services and SEO company team analysing organic traffic"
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

      {/* ================= SECTION 1: FREE SEO AUDIT REPORT ================= */}
      <section
        id="audit"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative scroll-mt-24"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free SEO Audit Report
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                Get Your Free SEO Audit Report
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Find out what is holding your website back in search. Our SEO company reviews your site and sends a clear report with the issues that matter most and what to fix first.
              </p>

              <ul className="space-y-3.5 mb-6">
                {auditChecklist.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span>
                      <b className="text-slate-900 font-bold">{item.label}</b>{" "}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-slate-500 font-mono">
                Free, no obligation, and we reply within 1 business day.
              </p>
            </div>

            {/* Interactive SEO Audit Request Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-orange-500 to-[#3FC7B0]" />
                <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-5">
                  Request your SEO audit
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="seo-audit-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="seo-audit-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="seo-audit-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="seo-audit-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="seo-audit-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="seo-audit-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="seo-audit-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Website URL *
                      </label>
                      <input
                        id="seo-audit-url"
                        type="text"
                        placeholder="https://example.com"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="seo-audit-need"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you need most?
                    </label>
                    <select
                      id="seo-audit-need"
                      value={need}
                      onChange={(e) => setNeed(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {auditNeedOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="seo-audit-goals"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Tell us about your goals
                    </label>
                    <textarea
                      id="seo-audit-goals"
                      rows={3}
                      placeholder="Target keywords, locations, competitors..."
                      value={goals}
                      onChange={(e) => setGoals(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-y"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleAuditSubmit}
                    className="w-full py-3.5 px-6 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Get My Free SEO Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500">
                    Your details are used only to prepare your audit.
                  </p>

                  {status && (
                    <div
                      role="status"
                      className={`p-4 rounded-xl text-sm border-l-4 ${
                        status.type === "error"
                          ? "bg-rose-50 border-rose-500 text-rose-800"
                          : "bg-emerald-50 border-emerald-500 text-slate-800"
                      }`}
                    >
                      {status.type === "error" ? (
                        status.message
                      ) : (
                        <>
                          Thanks, {status.name}! Your email app should open with
                          your request ready to send. If it does not,{" "}
                          <a
                            href={status.waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-primary underline hover:text-slate-900"
                          >
                            send it on WhatsApp
                          </a>
                          .
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 2: OVERVIEW ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-6">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Overview
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              What Our SEO Services Include
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                SEO is the work of making your website easier for search engines to understand and more useful to the people searching. Done well, it brings in visitors who are already looking for what you sell, month after month, without paying for every click.
              </p>
              <p>
                As an SEO company, we treat it as a system, not a bag of tricks. Our SEO services connect technical health, on-page content, local visibility and authority building, then measure everything against leads and revenue rather than rankings alone.
              </p>
              <p>
                You get one SEO service from one team that can also fix the website itself. That matters, because most SEO problems live in the design and code, and we can change both.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/seo/seo-audit-overview.webp"
                    width={600}
                    height={480}
                    alt="SEO audit report on a laptop"
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 3: CORE SEO SERVICES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              SEO Services
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Core SEO Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {coreSeoServices.map((svc) => (
              <div
                key={svc.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {svc.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {svc.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= SECTION 4: TECHNICAL SEO ================= */}
      <section
        id="technical"
        className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Technical SEO
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              Technical SEO: The Foundation Under Every Ranking
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              If search engines cannot crawl, render and trust your pages, no amount of content will rank. Because we are also a web design and development company, we fix these problems in the code, not just list them in a report.
            </p>
          </div>

          <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-xl shadow-slate-200/50 p-2 mb-8">
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/images/services/seo/technical-seo.webp"
                width={1200}
                height={480}
                alt="Technical SEO audit of site speed and indexing"
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
            </div>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {technicalSeoCards.map((card) => (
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
        </Container>
      </section>

      {/* ================= SECTION 5: ON-PAGE & CONTENT ================= */}
      <section
        id="on-page"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              On-page &amp; Content
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              On-Page SEO and Content That Matches Search Intent
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Ranking is not about repeating a keyword. It is about answering the question behind the search better than the pages already there. Our SEO service starts with intent: what does the searcher want, and which page on your site should deliver it?
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#FCFDFD] border border-slate-200/90 shadow-sm">
            <ul className="space-y-4">
              {onPageChecklist.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>
                    <b className="text-slate-900 font-bold">{item.label}</b>{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Want to know what is holding your site back?
              </h3>
              <p className="text-sm text-slate-300">
                Get a free SEO audit and a clear list of priorities.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#audit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free SEO Audit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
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

      {/* ================= SECTION 6: LOCAL SEO ================= */}
      <section
        id="local"
        className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Local SEO
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              Local SEO: Be Found by Customers Nearby
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              For businesses serving a city or region, local search brings the highest-intent traffic. Our local SEO service puts you in front of people who are ready to call, visit or book.
            </p>
          </div>

          <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2 mb-8">
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/images/services/seo/local-seo.webp"
                width={1200}
                height={480}
                alt="Local SEO Google Business Profile and map results"
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
            </div>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {localSeoCards.map((card) => (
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
        </Container>
      </section>

      {/* ================= SECTION 7: LINK BUILDING ================= */}
      <section
        id="off-page"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Link Building
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              Authority: Earning Links That Search Engines Trust
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Links from relevant, reputable sites remain a strong ranking signal. We focus on earning them honestly and avoid shortcuts that can lead to penalties.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#FCFDFD] border border-slate-200/90 shadow-sm">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {linkBuildingItems.map((item) => (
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

      {/* ================= SECTION 8: OUR PROCESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              How Our SEO Company Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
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

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#3FC7B0]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Ready to start with an audit?
              </h3>
              <p className="text-sm text-slate-300">
                Book a free consultation and get a clear plan upfront.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#audit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free SEO Audit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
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

      {/* ================= SECTION 9: REPORTING ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Reporting
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              What You See Every Month
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Rankings are only part of the story. Our SEO reports show what the work is doing for your business.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {reportingCards.map((card) => (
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
        </Container>
      </section>

      {/* ================= SECTION 10: WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software as Your SEO Company
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {whyUsCards.map((card) => (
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
              SEO Results From Recent Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resultItems.map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <figure className="overflow-hidden border-b border-slate-100 bg-slate-50">
                  <Image
                    src={item.image}
                    width={600}
                    height={400}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-auto object-cover block group-hover:scale-105 transition-transform duration-500"
                  />
                </figure>
                <div className="p-6">
                  <h3 className="text-xl font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    <AnimatedStatText text={item.desc} />
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Want results like these?
              </h3>
              <p className="text-sm text-slate-300">
                Tell us about your site and goals.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#audit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free SEO Audit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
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

      {/* ================= SECTION 12: PRICING ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              What Affects the Cost of SEO Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              SEO pricing depends on scope, so we quote after the audit. The main factors:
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

          <p className="mt-6 text-slate-600 text-sm sm:text-base leading-relaxed max-w-4xl">
            SEO takes time. Most sites see early technical gains within weeks and stronger ranking growth over several months. We will not promise a fixed ranking or date, because no honest SEO company can.
          </p>
        </Container>
      </section>

      {/* ================= SECTION 13: INDUSTRIES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Industries
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              SEO Services for Businesses Like Yours
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {industryTags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full bg-slate-50 border border-slate-200/90 text-sm font-semibold text-slate-800 shadow-xs hover:border-primary/40 hover:text-primary transition-colors"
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

      {/* ================= SECTION 14: ENGAGEMENT MODELS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Engagement Models
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Choose How We Work Together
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

      {/* ================= SECTION 15: FAQ ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              FAQ
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              SEO Services FAQs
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

      {/* ================= SECTION 16: FINAL CTA ================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white relative overflow-hidden">
        <div className="hidden md:block absolute top-[-20%] right-[10%] w-[420px] h-[420px] rounded-full bg-primary/20 blur-[110px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-[-20%] left-[10%] w-[380px] h-[380px] rounded-full bg-[#3FC7B0]/15 blur-[110px] pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-saira font-bold text-white leading-[1.18] tracking-tight mb-4">
            Ready to Grow With an SEO Company You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free SEO audit. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#audit"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free SEO Audit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:+8801716878931"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>Call Now</span>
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
