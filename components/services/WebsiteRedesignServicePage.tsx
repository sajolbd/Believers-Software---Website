"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Container from "components/shared/Container";
import { AnimatedStatText } from "components/shared/AnimatedNumber";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
  Clock,
  Smartphone,
  Gauge,
  TrendingDown,
  Lock,
  Palette,
  Sparkles,
  RefreshCw,
  Target,
  Zap,
  ShoppingCart,
  Brush,
  Search,
  ShieldCheck,
  FileText,
  Globe,
  Database,
  BarChart3,
  Rocket,
  Briefcase,
  Layout,
  Sliders,
  Plug,
  ClipboardCheck,
} from "lucide-react";

const heroChips = [
  "UX redesign",
  "Mobile-first",
  "SEO-safe",
  "Rebrand",
  "Figma",
];

const heroStats = [
  { value: "95+", label: "Core Web Vitals" },
  { value: "301", label: "Redirects protect your rankings" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "100%", label: "Design and code ownership" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free audit, no obligation",
  "Rankings protected through the switch",
  "Fixed scope, price and date",
  "You own everything we make",
];

const heroSteps = [
  {
    title: "1. Free audit",
    desc: "We review your site and what is holding it back.",
  },
  {
    title: "2. Clear plan",
    desc: "Keep-fix-redesign roadmap and quote in 1 day.",
  },
  {
    title: "3. Redesign & launch",
    desc: "Reviewed with you at every stage.",
  },
];

const auditChecklist = [
  {
    label: "Design and UX review:",
    text: "where visitors get confused or leave",
  },
  {
    label: "SEO snapshot:",
    text: "pages and rankings that must be protected",
  },
  {
    label: "Speed and mobile check:",
    text: "load time, Core Web Vitals and phone experience",
  },
  {
    label: "Content review:",
    text: "what to keep, rewrite or remove",
  },
  {
    label: "Redesign plan:",
    text: "scope, timeline and fixed quote",
  },
];

const problemOptions = [
  "Looks outdated",
  "Not getting enough leads or sales",
  "Slow or poor on mobile",
  "Rebranding",
  "Hard to update",
  "Dropping in Google rankings",
  "Not sure",
];

const pageCountOptions = ["Under 10", "10 – 30", "30 – 100", "100+"];

const signsCards = [
  {
    title: "It looks dated",
    desc: "Visitors judge your credibility in seconds, and an old design signals an old business.",
    icon: <Clock className="w-5 h-5 text-primary" />,
  },
  {
    title: "Poor on mobile",
    desc: "Text is small, buttons are hard to tap or layouts break on phones.",
    icon: <Smartphone className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Slow loading",
    desc: "Pages take several seconds, so visitors leave before they see anything.",
    icon: <Gauge className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Low enquiries or sales",
    desc: "Traffic arrives but few visitors call, fill forms or buy.",
    icon: <TrendingDown className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "Hard to update",
    desc: "Simple changes need a developer or break the layout.",
    icon: <Lock className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Out of step with your brand",
    desc: "The site no longer reflects your services, positioning or visual identity.",
    icon: <Palette className="w-5 h-5 text-emerald-600" />,
  },
];

const servicesOverview = [
  {
    href: "#r-refresh",
    title: "Visual design refresh",
    desc: "Modernize the look and feel while keeping your structure and content.",
    icon: <Sparkles className="w-5 h-5 text-primary" />,
  },
  {
    href: "#r-full",
    title: "Full website redesign and rebuild",
    desc: "New design, structure and code for a faster, more flexible site.",
    icon: <RefreshCw className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    href: "#r-ux",
    title: "UX and conversion redesign",
    desc: "Rework layouts and flows so more visitors become enquiries or buyers.",
    icon: <Target className="w-5 h-5 text-indigo-500" />,
  },
  {
    href: "#r-mobile",
    title: "Mobile-first redesign",
    desc: "Redesign around the phone experience, where most visitors arrive.",
    icon: <Smartphone className="w-5 h-5 text-amber-500" />,
  },
  {
    href: "#r-speed",
    title: "Speed-focused redesign",
    desc: "Cut load times and reach 95+ Core Web Vitals.",
    icon: <Zap className="w-5 h-5 text-emerald-600" />,
  },
  {
    href: "#r-ecom",
    title: "Ecommerce redesign",
    desc: "Improve product pages, search and checkout to lift sales.",
    icon: <ShoppingCart className="w-5 h-5 text-rose-500" />,
  },
  {
    href: "#r-brand",
    title: "Rebrand and brand refresh",
    desc: "Update the site to match a new identity, tone and positioning.",
    icon: <Brush className="w-5 h-5 text-blue-500" />,
  },
  {
    href: "#r-seo",
    title: "SEO-safe migration",
    desc: "Protect your rankings with redirects, content mapping and monitoring.",
    icon: <Search className="w-5 h-5 text-primary" />,
  },
];

const detailedServiceSections = [
  {
    id: "r-refresh",
    altBg: false,
    reversed: false,
    eyebrow: "Design Refresh",
    title: "Visual Design Refresh for a Modern, Credible Look",
    desc: "If your structure and content still work but the design feels tired, a refresh updates the look without the cost or risk of a full rebuild.",
    bullets: [
      "Modern typography, color and imagery",
      "Cleaner layouts and better spacing",
      "Updated components and consistent styling",
      "Existing content and URLs kept in place",
    ],
    bestFor: ["Sites that still perform", "Tight budgets", "Fast turnarounds"],
    image: "/images/services/website-redesign-services/redesign-refresh.webp",
    imageAlt: "Website visual design refresh",
  },
  {
    id: "r-full",
    altBg: true,
    reversed: true,
    eyebrow: "Full Redesign",
    title: "Full Website Redesign and Rebuild",
    desc: "When the structure, code or platform is holding you back, a full redesign gives you a new foundation: better design, faster pages and easier management.",
    bullets: [
      "New site structure based on how customers search and buy",
      "Fresh design built around your brand",
      "Modern, fast, secure code",
      "Easy-to-use editing for your team",
    ],
    bestFor: ["Outgrown sites", "Slow or fragile builds", "Major rebrands"],
    image: "/images/services/website-redesign-services/redesign-full.webp",
    imageAlt: "Full website redesign and rebuild",
  },
  {
    id: "r-ux",
    altBg: false,
    reversed: false,
    eyebrow: "UX & Conversion",
    title: "UX and Conversion-Focused Redesign",
    desc: "Traffic means little if visitors do not act. We analyze behavior, then rework layouts, messaging and calls to action to lift enquiries and sales.",
    bullets: [
      "Analytics and behavior review of your current site",
      "Clearer message and page hierarchy",
      "Simpler forms, checkout and booking flows",
      "Trust signals placed where doubt appears",
    ],
    bestFor: [
      "Sites with traffic but few leads",
      "Lead generation",
      "Service businesses",
    ],
    image: "/images/services/website-redesign-services/redesign-ux-conversion.webp",
    imageAlt: "UX and conversion-focused website redesign",
  },
  {
    id: "r-mobile",
    altBg: true,
    reversed: true,
    eyebrow: "Mobile-First",
    title: "Mobile-First Website Redesign",
    desc: "Most visitors arrive on a phone. We redesign the small-screen experience first so it is excellent everywhere, not an afterthought.",
    bullets: [
      "Tap-friendly navigation and buttons",
      "Readable text and clear layouts on small screens",
      "Optimized images for mobile networks",
      "Click-to-call and WhatsApp buttons",
    ],
    bestFor: ["Local businesses", "Stores", "Content sites"],
    image: "/images/services/website-redesign-services/redesign-mobile.webp",
    imageAlt: "Mobile-first website redesign",
  },
  {
    id: "r-speed",
    altBg: false,
    reversed: false,
    eyebrow: "Speed",
    title: "Speed-Focused Redesign for Better Core Web Vitals",
    desc: "Slow pages lose visitors and rankings. We rebuild with a lean design, optimized assets and clean code that load quickly on any connection.",
    bullets: [
      "Lightweight layouts and efficient code",
      "Image compression and modern formats",
      "Caching, font and script optimization",
      "Core Web Vitals checked before launch, with a 95+ target",
    ],
    bestFor: ["Slow sites", "Image-heavy sites", "SEO-driven sites"],
    image: "/images/services/website-redesign-services/redesign-speed.webp",
    imageAlt: "Speed-focused website redesign with strong Core Web Vitals",
  },
  {
    id: "r-ecom",
    altBg: true,
    reversed: true,
    eyebrow: "Ecommerce",
    title: "Ecommerce Website Redesign That Lifts Sales",
    desc: "Small friction in browsing and checkout costs real revenue. We redesign stores around how shoppers find, compare and buy.",
    bullets: [
      "Clearer category and product pages",
      "Better search, filters and navigation",
      "Shorter, simpler checkout",
      "Trust badges, reviews and clear shipping info",
    ],
    bestFor: [
      "Online stores",
      "Growing retailers",
      "Brands with high cart abandonment",
    ],
    image: "/images/services/website-redesign-services/redesign-ecommerce.webp",
    imageAlt: "Ecommerce website redesign",
  },
  {
    id: "r-brand",
    altBg: false,
    reversed: false,
    eyebrow: "Rebrand",
    title: "Rebrand and Brand Refresh Website Redesign",
    desc: "When your brand changes, your website should change with it. We update the site so your identity, tone and message are consistent everywhere.",
    bullets: [
      "New logo, color and type applied across the site",
      "Updated messaging and imagery",
      "Consistent components and templates",
      "Smooth switchover with no broken pages",
    ],
    bestFor: [
      "Rebranding companies",
      "Mergers",
      "Repositioned businesses",
    ],
    image: "/images/services/website-redesign-services/redesign-rebrand.webp",
    imageAlt: "Rebrand website redesign",
  },
  {
    id: "r-seo",
    altBg: true,
    reversed: true,
    eyebrow: "SEO-Safe Migration",
    title: "SEO-Safe Redesign That Protects Your Rankings",
    desc: "A careless redesign can wipe out years of search traffic. We plan the switch so the pages that earn you visitors keep earning them.",
    bullets: [
      "Inventory of ranking pages, URLs and backlinks",
      "301 redirect map for every changed address",
      "Content and metadata preserved or improved",
      "Search Console and ranking monitoring after launch",
    ],
    bestFor: [
      "Sites with existing traffic",
      "Sites with strong rankings",
      "Long-standing domains",
    ],
    image: "/images/services/website-redesign-services/redesign-seo-migration.webp",
    imageAlt: "SEO-safe website redesign and migration",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Audit",
    desc: "Design, UX, speed, content and SEO review of your current site.",
  },
  {
    num: "02",
    title: "Strategy",
    desc: "Goals, keep-fix-remove plan and new site structure.",
  },
  {
    num: "03",
    title: "Design",
    desc: "Wireframes and visual design reviewed with you before development.",
  },
  {
    num: "04",
    title: "Build",
    desc: "Fast, secure, mobile-friendly development with SEO included.",
  },
  {
    num: "05",
    title: "Test & launch",
    desc: "Redirects, tracking and testing, then a managed go-live.",
  },
  {
    num: "06",
    title: "Monitor & grow",
    desc: "Ranking and speed monitoring, then ongoing improvements.",
  },
];

const protectCards = [
  {
    title: "Your search rankings",
    desc: "Ranking pages, URLs and backlinks are mapped and redirected.",
    icon: <Search className="w-5 h-5 text-primary" />,
  },
  {
    title: "Your best content",
    desc: "High-performing pages and copy are kept or improved, not discarded.",
    icon: <FileText className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Your domain and accounts",
    desc: "Hosting, analytics and accounts stay in your name.",
    icon: <Globe className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Your data",
    desc: "Customers, orders, posts and forms migrate safely.",
    icon: <Database className="w-5 h-5 text-emerald-600" />,
  },
];

const beforeAfterRows = [
  {
    area: "Design",
    before: "Dated, inconsistent",
    after: "Modern, on-brand, consistent",
  },
  {
    area: "Mobile",
    before: "Hard to use on phones",
    after: "Mobile-first and tap-friendly",
  },
  {
    area: "Speed",
    before: "Slow, heavy pages",
    after: "Lean pages, 95+ Core Web Vitals target",
  },
  {
    area: "Conversions",
    before: "Visitors leave without acting",
    after: "Clear paths to enquire or buy",
  },
  {
    area: "Management",
    before: "Hard to update",
    after: "Easy for your team to edit",
  },
  {
    area: "SEO",
    before: "Structure holding rankings back",
    after: "Clean structure, rankings protected",
  },
];

const whyUsCards = [
  {
    title: "Evidence before opinions",
    desc: "We audit before we design, so changes target real problems.",
    icon: <BarChart3 className="w-5 h-5 text-primary" />,
  },
  {
    title: "Design, build and growth together",
    desc: "One website redesign agency for design, development, security, SEO and marketing.",
    icon: <Rocket className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "You own everything",
    desc: "100% ownership of design files, code, content and accounts. No lock-in.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Fixed scope and price",
    desc: "Cost, scope and delivery date are agreed upfront.",
    icon: <Briefcase className="w-5 h-5 text-amber-500" />,
  },
];

const caseStudies = [
  {
    title: "Local service business",
    desc: "Restructured and redesigned site moved from page three to page one.",
    image: "/images/services/website-redesign-services/redesign-case-1.webp",
    imageAlt: "Website redesign before and after for a service business",
  },
  {
    title: "E-commerce store",
    desc: "Plugin-heavy store redesigned on a lean build. Pages are 62% faster.",
    image: "/images/services/website-redesign-services/redesign-case-2.webp",
    imageAlt: "Ecommerce website redesign before and after",
  },
  {
    title: "SaaS platform",
    desc: "Rebuilt in Next.js. Load time now under 1.5 seconds.",
    image: "/images/services/website-redesign-services/redesign-case-3.webp",
    imageAlt: "SaaS website redesign before and after",
  },
];

const pricingFactors = [
  {
    title: "Number of pages",
    desc: "A ten-page site costs less than a hundred-page site.",
    icon: <Layout className="w-5 h-5 text-primary" />,
  },
  {
    title: "Depth of change",
    desc: "Visual refresh versus full restructure and rebuild.",
    icon: <Sliders className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Features and integrations",
    desc: "Booking, portals, stores and third-party tools.",
    icon: <Plug className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Content and migration",
    desc: "Rewriting, new photography and moving existing content.",
    icon: <FileText className="w-5 h-5 text-amber-500" />,
  },
];

const industries = [
  "E-commerce & Retail",
  "Local Services",
  "Healthcare & Clinics",
  "Professional Services",
  "Education & Nonprofits",
  "Real Estate",
  "Hospitality & Travel",
  "SaaS & Startups",
];

const tools = [
  "Figma",
  "React",
  "Next.js",
  "Node.js",
  "Google Analytics 4",
  "Search Console",
];

const engagementModels = [
  {
    title: "Audit Only",
    desc: "A full review with a prioritized plan you can run yourself or hand to us.",
    featured: false,
    icon: <ClipboardCheck className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Fixed-Price Redesign",
    desc: "Defined scope, price and timeline. Full ownership on handover.",
    featured: true,
    icon: <Briefcase className="w-5 h-5 text-primary" />,
  },
  {
    title: "Redesign + Growth",
    desc: "New site, then SEO, marketing and care. Month-to-month.",
    featured: false,
    icon: <Rocket className="w-5 h-5 text-primary" />,
  },
];

const faqs = [
  {
    q: "What are website redesign services?",
    a: "Website redesign services improve an existing site's design, structure, speed, mobile experience and conversion performance, while protecting its content and search rankings.",
  },
  {
    q: "What does a website redesign company do?",
    a: "A website redesign company audits your current site, plans what to keep and change, redesigns the layout and experience, rebuilds it, migrates content and launches without losing SEO.",
  },
  {
    q: "How much do website redesign services cost?",
    a: "It depends on page count, depth of change, features and content. We provide a fixed quote after a free audit.",
  },
  {
    q: "How long does a website redesign take?",
    a: "Timelines depend on scope. You receive a clear delivery date during planning, before you sign.",
  },
  {
    q: "Will a redesign hurt my Google rankings?",
    a: "Not if it is planned properly. We map your ranking pages, set 301 redirects, preserve key content and monitor rankings after launch.",
  },
  {
    q: "Do I need a full redesign or just a refresh?",
    a: "If your structure and content still work, a visual refresh may be enough. If speed, structure or platform limits are the problem, a full redesign is better. Our audit tells you which.",
  },
  {
    q: "Can you keep my content?",
    a: "Yes. We keep and improve content that works, rewrite what does not and remove what is outdated.",
  },
  {
    q: "Will my redesigned site be mobile-friendly and fast?",
    a: "Yes. We design mobile-first and target 95+ Core Web Vitals.",
  },
  {
    q: "Do I own my redesigned website?",
    a: "Yes. You own the design files, code, content and accounts. There is no lock-in.",
  },
];

export default function WebsiteRedesignServicePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [problem, setProblem] = useState(problemOptions[0]);
  const [pageCount, setPageCount] = useState(pageCountOptions[0]);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<{
    type: "error" | "success";
    message: string;
    waHref?: string;
    safeName?: string;
  } | null>(null);

  const handleSubmit = () => {
    const n = fullName.trim();
    const e = email.trim();
    const u = websiteUrl.trim();
    if (!n || !/^\S+@\S+\.\S+$/.test(e) || !u) {
      setStatus({
        type: "error",
        message: "Please enter your name, a valid email and your website URL.",
      });
      return;
    }

    const body =
      `Name: ${n}\n` +
      `Email: ${e}\n` +
      `Phone: ${phone.trim()}\n` +
      `Website: ${u}\n` +
      `Problem: ${problem}\n` +
      `Pages: ${pageCount}\n` +
      `Details: ${details.trim()}`;

    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `Website redesign audit request\n${body}`
    )}`;
    const safeName = n.replace(/[<>&]/g, "");

    setStatus({
      type: "success",
      safeName,
      message: `Thanks, ${safeName}! Your email app should open with your request ready to send. If it does not,`,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Website Redesign Audit Request"
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-[#FCFDFD] text-slate-900">
      {/* ================= HERO ================= */}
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
              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-saira font-bold text-white leading-[1.14] tracking-tight mb-5">
                Website Redesign Services That Turn an Outdated Site Into Your Best Salesperson
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is a website redesign company and agency. We audit your current site, redesign what holds it back and protect your rankings, so you get a faster, modern site that brings in more enquiries.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#audit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Redesign Audit</span>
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
                    src="/images/services/website-redesign-services/hero-website-redesign.webp"
                    width={840}
                    height={640}
                    alt="Website redesign company showing a website before and after redesign"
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

      {/* ================= FREE REDESIGN AUDIT FORM ================= */}
      <section
        id="audit"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Redesign Audit
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-5">
                Get a Free Website Redesign Audit and Quote
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Tell us your website address and what is not working. Our team will review the site and send a clear report on what to keep, what to fix and what a redesign should achieve, along with a fixed quote.
              </p>

              <ul className="space-y-3.5 mb-6">
                {auditChecklist.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700"
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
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

            <div className="lg:col-span-6" id="estimate">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-amber-500 to-[#3FC7B0]" />
                <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-5">
                  Request your redesign audit
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wr-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="wr-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wr-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="wr-email"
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
                        htmlFor="wr-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="wr-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wr-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Current website URL *
                      </label>
                      <input
                        id="wr-url"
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
                      htmlFor="wr-problem"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What is the main problem?
                    </label>
                    <select
                      id="wr-problem"
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {problemOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="wr-pages"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Roughly how many pages?
                    </label>
                    <select
                      id="wr-pages"
                      value={pageCount}
                      onChange={(e) => setPageCount(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {pageCountOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="wr-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Anything else we should know?
                    </label>
                    <textarea
                      id="wr-details"
                      rows={3}
                      placeholder="Goals, sites you like, what you want to keep..."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-y"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full py-3.5 px-6 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Get My Free Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500 text-center">
                    Never send passwords in this form. We arrange secure access later.
                  </p>

                  {status && (
                    <div
                      role="status"
                      className={`p-4 rounded-xl text-sm border-l-4 ${
                        status.type === "error"
                          ? "bg-red-50 border-red-500 text-red-700"
                          : "bg-emerald-50 border-emerald-500 text-emerald-800"
                      }`}
                    >
                      {status.message}{" "}
                      {status.waHref && (
                        <a
                          href={status.waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold underline text-emerald-900 hover:text-primary"
                        >
                          send it on WhatsApp
                        </a>
                      )}
                      {status.waHref ? "." : ""}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= OVERVIEW ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
            <span className="w-5 h-[2px] bg-primary" />
            Overview
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-8 max-w-3xl">
            Website Redesign Services That Improve Results, Not Just Looks
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-slate-600 text-base sm:text-[17px] leading-relaxed">
              <p>
                A website that looked great five years ago can quietly cost you customers today. It may be slow, awkward on phones, hard to update or built around how your business used to work.
              </p>
              <p>
                Our website redesign services start with evidence, not taste. We look at how visitors actually use your site, what is ranking, and what is holding back enquiries and sales, then redesign to fix those problems while protecting everything that already works.
              </p>
              <p>
                As a website redesign company that also builds, secures and markets websites, we carry the project from audit to launch and growth in one team.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/50">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/website-redesign-services/website-redesign-overview.webp"
                    width={600}
                    height={480}
                    alt="Website redesign company comparing old and new website designs"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SIGNS YOU NEED A REDESIGN ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Signs You Need a Redesign
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Signs It Is Time for a Website Redesign
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {signsCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-primary/40 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 p-6 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-4 shadow-sm">
                  {card.icon}
                </div>
                <h3 className="font-saira font-bold text-lg text-slate-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Band */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#16213e] to-[#0f172a] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800 shadow-xl shadow-slate-900/15">
            <div>
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1.5">
                Recognize your site in this list?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Get a free redesign audit and find out what to fix first.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#audit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Redesign Audit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/8801716878931"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#25d366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= OUR SERVICES OVERVIEW ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Services
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Website Redesign Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicesOverview.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-white border border-slate-200/85 hover:border-primary/60 hover:shadow-xl hover:shadow-slate-200/60 p-6 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/70 group-hover:bg-primary/10 group-hover:border-primary/25 flex items-center justify-center mb-4 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="font-saira font-bold text-lg text-slate-900 group-hover:text-primary transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-saira font-bold text-primary group-hover:gap-2.5 transition-all">
                  Learn more →
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= 8 DETAILED SERVICE SECTIONS ================= */}
      {detailedServiceSections.map((sec) => (
        <section
          key={sec.id}
          id={sec.id}
          className={`py-14 sm:py-16 lg:py-20 border-b border-slate-100 scroll-mt-24 ${
            sec.altBg
              ? "bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80"
              : "bg-white"
          }`}
        >
          <Container>
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              {sec.eyebrow}
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[38px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-8 max-w-3xl">
              {sec.title}
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div
                className={`lg:col-span-6 ${
                  sec.reversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed mb-6">
                  {sec.desc}
                </p>

                <ul className="space-y-3 mb-6">
                  {sec.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700"
                    >
                      <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                  <b>Best for:</b>
                </p>
                <div className="flex flex-wrap gap-2 mb-7">
                  {sec.bestFor.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-slate-100 border border-slate-200/80 text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#estimate"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md shadow-primary/20"
                >
                  <span>Get an Estimate for This</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div
                className={`lg:col-span-6 ${
                  sec.reversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <figure className="rounded-3xl overflow-hidden border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/50">
                  <div className="rounded-2xl overflow-hidden">
                    <Image
                      src={sec.image}
                      width={720}
                      height={560}
                      alt={sec.imageAlt}
                      className="w-full h-auto object-cover block"
                    />
                  </div>
                </figure>
              </div>
            </div>
          </Container>
        </section>
      ))}

      {/* ================= OUR PROCESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Website Redesign Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-primary/45 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 p-6 transition-all"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary font-mono font-extrabold text-sm mb-4">
                  {step.num}
                </span>
                <h3 className="font-saira font-bold text-lg text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Band */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#16213e] to-[#0f172a] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800 shadow-xl shadow-slate-900/15">
            <div>
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1.5">
                Ready to start with an audit?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Book a free consultation and get a clear delivery date upfront.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#audit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Redesign Audit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:+8801716878931"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                <Phone className="w-4 h-4 text-[#3FC7B0]" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= WHAT WE PROTECT ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              What We Protect
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              What We Keep When We Redesign
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {protectCards.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200/85 hover:border-primary/45 hover:shadow-lg hover:shadow-slate-200/50 p-6 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-saira font-bold text-lg text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= BEFORE & AFTER TABLE ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Before &amp; After
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              What Changes After a Redesign
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-200/40">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider">
                    Area
                  </th>
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider text-slate-300">
                    Before
                  </th>
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider text-[#3FC7B0]">
                    After
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm sm:text-[15px]">
                {beforeAfterRows.map((row) => (
                  <tr
                    key={row.area}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-4 px-6 font-saira font-bold text-slate-900">
                      {row.area}
                    </td>
                    <td className="py-4 px-6 text-slate-500">{row.before}</td>
                    <td className="py-4 px-6 font-medium text-slate-900">
                      <span className="inline-flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0 stroke-[3]" />
                        <span>{row.after}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ================= WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9 max-w-3xl">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software as Your Website Redesign Company
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyUsCards.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200/85 hover:border-primary/45 hover:shadow-lg hover:shadow-slate-200/50 p-6 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-saira font-bold text-lg text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= RESULTS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Results
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Recent Website Redesign Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <div
                key={study.title}
                className="rounded-3xl bg-white border border-slate-200/85 overflow-hidden shadow-md shadow-slate-200/40 hover:shadow-xl hover:border-primary/40 transition-all flex flex-col"
              >
                <figure className="p-2 pb-0">
                  <div className="rounded-2xl overflow-hidden bg-slate-900">
                    <Image
                      src={study.image}
                      width={600}
                      height={400}
                      alt={study.imageAlt}
                      className="w-full h-auto object-cover block"
                    />
                  </div>
                </figure>
                <div className="p-6 flex-1">
                  <h3 className="font-saira font-bold text-lg text-slate-900 mb-2">
                    {study.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {study.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Band */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#16213e] to-[#0f172a] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800 shadow-xl shadow-slate-900/15">
            <div>
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1.5">
                Want results like these?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                See our portfolio or tell us about your site.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#audit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Redesign Audit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/#portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                <span>View Portfolio</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= PRICING ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              What Affects the Cost of Website Redesign Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every redesign is different, so we quote after the audit. The main factors:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pricingFactors.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200/85 hover:border-primary/45 p-6 shadow-sm transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-saira font-bold text-lg text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-7 text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            You get a fixed scope, price and delivery date before work starts. Large sites can be redesigned in phases so the most important pages launch first.
          </p>
        </Container>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Industries
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Website Redesign for Businesses Like Yours
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {industries.map((ind) => (
                <span
                  key={ind}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-slate-50 border border-slate-200/85 text-slate-800 hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {ind}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold bg-slate-900 text-white border border-slate-800"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ================= ENGAGEMENT MODELS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9">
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
                className={`rounded-3xl p-7 border transition-all ${
                  model.featured
                    ? "bg-white border-primary/50 shadow-xl shadow-primary/10 ring-1 ring-primary/15"
                    : "bg-white border-slate-200/85 shadow-sm hover:border-primary/40 hover:shadow-lg"
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4">
                  {model.icon}
                </div>
                <h3 className="font-saira font-bold text-xl text-slate-900 mb-2.5">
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

      {/* ================= FAQ ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 inline-flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                FAQ
                <span className="w-5 h-[2px] bg-primary" />
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
                Website Redesign Services FAQs
              </h2>
            </div>

            <div className="space-y-3.5">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-all overflow-hidden ${
                      isOpen
                        ? "bg-white border-primary/40 shadow-md shadow-slate-200/50"
                        : "bg-slate-50/70 border-slate-200/80 hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                    >
                      <span className="font-saira font-bold text-base sm:text-[17px] text-slate-900">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-primary shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-100">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="relative py-16 sm:py-20 bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white overflow-hidden">
        <div className="hidden md:block absolute top-[-20%] right-[-5%] w-[480px] h-[480px] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-[-20%] left-[-5%] w-[420px] h-[420px] rounded-full bg-[#3FC7B0]/15 blur-[110px] pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-saira font-bold text-white leading-[1.18] tracking-tight mb-4">
            Ready to Work With a Website Redesign Agency You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free redesign audit. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#audit"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Redesign Audit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:+8801716878931"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
            >
              <Phone className="w-4 h-4 text-[#3FC7B0]" />
              <span>Call Now</span>
            </a>
          </div>

          <p className="mt-7 text-xs sm:text-sm font-mono text-slate-400">
            hello@believerssoftware.com · +880 1716 878931 · House No 1787, Merul Badda, Dhaka 1212
          </p>
        </Container>
      </section>

      {/* ================= FLOATING WHATSAPP ================= */}
      <a
        href="https://wa.me/8801716878931"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25d366] hover:bg-[#1ebe5d] text-white font-saira font-bold text-sm shadow-lg shadow-black/25 transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
