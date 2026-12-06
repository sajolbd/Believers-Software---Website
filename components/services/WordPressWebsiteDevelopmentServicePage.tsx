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
  Palette,
  Building2,
  ShoppingCart,
  Target,
  RefreshCw,
  ArrowLeftRight,
  Zap,
  LifeBuoy,
  Edit3,
  Layers,
  Search,
  ShieldCheck,
  Puzzle,
  DollarSign,
  Smartphone,
  Accessibility,
  BarChart3,
  Layout,
  Sliders,
  FileText,
  Briefcase,
  Rocket,
} from "lucide-react";

const heroChips = [
  "Custom themes",
  "WooCommerce",
  "Redesign",
  "Migration",
  "Figma",
];

const heroStats = [
  { value: "95+", label: "Core Web Vitals" },
  { value: "100%", label: "Design and site ownership" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "99.9%", label: "Uptime on maintained sites" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free consultation, no obligation",
  "Designed in Figma before we build",
  "Easy to edit, hard to break",
  "You own everything we make",
];

const heroSteps = [
  {
    title: "1. Tell us your goals",
    desc: "Share your business and the site you want.",
  },
  {
    title: "2. Get a clear plan",
    desc: "Approach, quote and timeline in 1 day.",
  },
  {
    title: "3. Design, build, launch",
    desc: "Reviewed with you at every stage.",
  },
];

const quoteChecklist = [
  {
    label: "Goal review:",
    text: "what the website must achieve for your business",
  },
  {
    label: "Design direction:",
    text: "a look and feel built around your brand",
  },
  {
    label: "Page and template plan:",
    text: "the pages and layouts you need",
  },
  {
    label: "Editing plan:",
    text: "how your team will update the site easily",
  },
  {
    label: "Fixed quote and timeline:",
    text: "scope, price and delivery date upfront",
  },
];

const needOptions = [
  "New WordPress website design",
  "WordPress website redesign",
  "WooCommerce store design",
  "Custom WordPress theme design",
  "Move my site to WordPress",
  "Not sure yet",
];

const budgetOptions = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $8,000",
  "$8,000+",
];

const whyWordPressCards = [
  {
    title: "Easy to edit",
    desc: "Update text, images and pages yourself with the block editor, no developer needed.",
    icon: <Edit3 className="w-5 h-5 text-primary" />,
  },
  {
    title: "Flexible and scalable",
    desc: "Start with a simple site and add pages, a blog or a store as you grow.",
    icon: <Layers className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "SEO friendly",
    desc: "Clean structure, fast pages and flexible content control suit search optimization.",
    icon: <Search className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "You own it",
    desc: "Open-source platform with no vendor lock-in. Your content and site are yours.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Huge ecosystem",
    desc: "Thousands of integrations for forms, bookings, payments and marketing tools.",
    icon: <Puzzle className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Cost effective",
    desc: "Lower build and upkeep cost than fully custom software for most business sites.",
    icon: <DollarSign className="w-5 h-5 text-rose-500" />,
  },
];

const comparisonRows = [
  {
    factor: "Brand identity",
    theme: "Looks like many other sites",
    custom: "Unique to your business",
  },
  {
    factor: "Speed",
    theme: "Often heavy with unused features",
    custom: "Lean, only what you need",
  },
  {
    factor: "Plugins",
    theme: "Many needed to fill gaps",
    custom: "Fewer, chosen carefully",
  },
  {
    factor: "Editing",
    theme: "Can break the layout",
    custom: "Reusable blocks keep layouts safe",
  },
  {
    factor: "SEO",
    theme: "Limited structure control",
    custom: "Structure planned for search",
  },
  {
    factor: "Scalability",
    theme: "Hard to extend cleanly",
    custom: "Built to grow with you",
  },
];

const servicesOverview = [
  {
    href: "#w-theme",
    title: "Custom WordPress theme design",
    desc: "A unique design system built for your brand, not a recycled template.",
    icon: <Palette className="w-5 h-5 text-primary" />,
  },
  {
    href: "#w-business",
    title: "Business website design",
    desc: "Professional WordPress sites that build trust and generate enquiries.",
    icon: <Building2 className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    href: "#w-woo",
    title: "WooCommerce store design",
    desc: "Online stores designed for easy browsing and fast checkout.",
    icon: <ShoppingCart className="w-5 h-5 text-indigo-500" />,
  },
  {
    href: "#w-landing",
    title: "WordPress landing pages",
    desc: "Focused pages for campaigns that turn traffic into leads.",
    icon: <Target className="w-5 h-5 text-amber-500" />,
  },
  {
    href: "#w-redesign",
    title: "WordPress redesign",
    desc: "Modernize an old site while keeping your content and rankings.",
    icon: <RefreshCw className="w-5 h-5 text-rose-500" />,
  },
  {
    href: "#w-migrate",
    title: "Migration to WordPress",
    desc: "Move from another platform without losing pages or SEO.",
    icon: <ArrowLeftRight className="w-5 h-5 text-emerald-600" />,
  },
  {
    href: "#w-speed",
    title: "Speed-focused design",
    desc: "Lean layouts and optimized assets for strong Core Web Vitals.",
    icon: <Zap className="w-5 h-5 text-blue-500" />,
  },
  {
    href: "#w-support",
    title: "Editor training and support",
    desc: "Training so your team can manage the site, plus ongoing care.",
    icon: <LifeBuoy className="w-5 h-5 text-primary" />,
  },
];

const detailedServiceSections = [
  {
    id: "w-theme",
    altBg: true,
    reversed: false,
    eyebrow: "Custom Theme Design",
    title: "Custom WordPress Theme Design Built Around Your Brand",
    desc: "Instead of forcing your brand into a purchased theme, we design the whole site first, then build a theme that matches it exactly.",
    bullets: [
      "Brand-led design system in Figma before any build",
      "Unique layouts for every key page type",
      "Reusable blocks so new pages always stay on brand",
      "Clean, lightweight theme without unused features",
    ],
    bestFor: [
      "Brands that want to stand out",
      "Growing businesses",
      "Marketing-led sites",
    ],
    image:
      "/images/services/wordpress-website-design-company/wordpress-custom-theme.webp",
    imageAlt: "Custom WordPress theme design",
  },
  {
    id: "w-business",
    altBg: false,
    reversed: true,
    eyebrow: "Business Websites",
    title: "WordPress Business Website Design That Generates Leads",
    desc: "Your site should explain what you do in seconds, prove you are credible and make the next step obvious. We design WordPress business sites around exactly that journey.",
    bullets: [
      "Clear homepage message and service structure",
      "Trust signals, reviews and case studies in context",
      "Quote and enquiry forms that are quick to complete",
      "Click-to-call and WhatsApp buttons for mobile visitors",
    ],
    bestFor: ["Service companies", "Professional firms", "Local businesses"],
    image:
      "/images/services/wordpress-website-design-company/wordpress-business-website.webp",
    imageAlt: "WordPress business website design",
  },
  {
    id: "w-woo",
    altBg: true,
    reversed: false,
    eyebrow: "WooCommerce",
    title: "WooCommerce Store Design That Turns Browsers Into Buyers",
    desc: "Shoppers leave at the first sign of friction. We design WooCommerce stores that are easy to browse, trustworthy and quick to check out on any device.",
    bullets: [
      "Category and product pages built for clear comparison",
      "Fast, simple cart and checkout flow",
      "Mobile-first shopping experience",
      "Trust badges, reviews and clear shipping information",
    ],
    bestFor: ["Online retailers", "Brands selling direct", "Product catalogs"],
    image:
      "/images/services/wordpress-website-design-company/wordpress-woocommerce-design.webp",
    imageAlt: "WooCommerce store design",
  },
  {
    id: "w-landing",
    altBg: false,
    reversed: true,
    eyebrow: "Landing Pages",
    title: "WordPress Landing Page Design for Campaigns",
    desc: "A landing page has one job. We design each one around a single goal and a clear next step, with fast loading to protect your ad spend.",
    bullets: [
      "One focused message and a single call to action",
      "Layouts that hold attention on mobile",
      "Forms and tracking set up to measure results",
      "Variations ready for testing",
    ],
    bestFor: ["Ad campaigns", "Product launches", "Lead generation"],
    image:
      "/images/services/wordpress-website-design-company/wordpress-landing-page.webp",
    imageAlt: "WordPress landing page design",
  },
  {
    id: "w-redesign",
    altBg: true,
    reversed: false,
    eyebrow: "Redesign",
    title: "WordPress Website Redesign That Protects Your Rankings",
    desc: "An outdated site costs you trust and leads, but a careless redesign can erase your traffic. We redesign with both in mind.",
    bullets: [
      "Audit of what works, what does not and what ranks today",
      "New structure and design based on real visitor behavior",
      "301 redirect mapping to preserve rankings and links",
      "Content improved and migrated, not just copied",
    ],
    bestFor: [
      "Dated WordPress sites",
      "Slow, plugin-heavy sites",
      "Rebranding businesses",
    ],
    image:
      "/images/services/wordpress-website-design-company/wordpress-redesign.webp",
    imageAlt: "WordPress website redesign that protects SEO",
  },
  {
    id: "w-migrate",
    altBg: false,
    reversed: true,
    eyebrow: "Migration",
    title: "Migration to WordPress Without Losing Content or SEO",
    desc: "Moving to WordPress should be an upgrade, not a setback. We plan the move so pages, links and rankings carry over.",
    bullets: [
      "Content and URL inventory before the move",
      "Redesigned layouts built for WordPress editing",
      "Redirects for every changed page",
      "Testing and monitoring after go-live",
    ],
    bestFor: [
      "Sites on older platforms",
      "Site builders with limits",
      "Businesses wanting more control",
    ],
    image:
      "/images/services/wordpress-website-design-company/wordpress-migration.webp",
    imageAlt: "Website migration to WordPress",
  },
  {
    id: "w-speed",
    altBg: true,
    reversed: false,
    eyebrow: "Speed",
    title: "Speed-Focused WordPress Design",
    desc: "Slow WordPress sites lose visitors and rankings. We design for speed from the first sketch, with lean layouts, optimized images and few plugins.",
    bullets: [
      "Lightweight layouts without heavy scripts",
      "Image compression and modern formats",
      "Caching and font optimization",
      "Core Web Vitals checked before launch, with a target of 95+",
    ],
    bestFor: ["Image-heavy sites", "Stores and blogs", "SEO-focused sites"],
    image:
      "/images/services/wordpress-website-design-company/wordpress-speed.webp",
    imageAlt: "Fast WordPress website design with strong Core Web Vitals",
  },
  {
    id: "w-support",
    altBg: false,
    reversed: true,
    eyebrow: "Training & Support",
    title: "Editor Training and Ongoing WordPress Care",
    desc: "A great design is only useful if your team can keep it fresh. We show you how to manage the site, and we can look after it for you.",
    bullets: [
      "Walkthrough of the editor, pages, menus and media",
      "Short how-to guide for your team",
      "Updates, security, backups and monitoring on a monthly plan",
      "Month-to-month, no lock-in",
    ],
    bestFor: ["Teams without developers", "Busy owners", "Content-led sites"],
    image:
      "/images/services/wordpress-website-design-company/wordpress-support.webp",
    imageAlt: "WordPress editor training and ongoing support",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Goals, audience, competitors and success metrics.",
  },
  {
    num: "02",
    title: "Sitemap & wireframes",
    desc: "Page structure and layouts reviewed with you.",
  },
  {
    num: "03",
    title: "Visual design",
    desc: "Brand-led design in Figma with revision rounds.",
  },
  {
    num: "04",
    title: "WordPress build",
    desc: "Design applied to a lean, secure, SEO-ready WordPress site.",
  },
  {
    num: "05",
    title: "Training & launch",
    desc: "Testing, editor training and go-live.",
  },
  {
    num: "06",
    title: "Care & growth",
    desc: "Security, updates, SEO and marketing after launch.",
  },
];

const securitySeoCards = [
  {
    title: "Security hardening",
    desc: "Firewall, login protection, backups and limited plugins as standard.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Fast by design",
    desc: "Lightweight layouts and optimized assets for strong Core Web Vitals.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "SEO-ready structure",
    desc: "Clean headings, URLs, schema and templates planned for search.",
    icon: <Search className="w-5 h-5 text-primary" />,
  },
  {
    title: "Mobile first",
    desc: "Designed on small screens first, then scaled up.",
    icon: <Smartphone className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Accessible",
    desc: "Readable contrast, clear labels and keyboard-friendly navigation.",
    icon: <Accessibility className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Tracking ready",
    desc: "Analytics and Search Console connected at launch.",
    icon: <BarChart3 className="w-5 h-5 text-rose-500" />,
  },
];

const deliverables = [
  "Approved design files and a reusable block and template library",
  "The complete, tested WordPress site live on your hosting",
  "Full ownership of the site, content, theme and admin access",
  "Analytics, Search Console and tracking configured",
  "Editor training and a short how-to guide",
  "Security hardening, backups and SSL in place",
];

const whyUsCards = [
  {
    title: "Design first, then build",
    desc: "We design in Figma before building, so you approve the look before any code.",
    icon: <Palette className="w-5 h-5 text-primary" />,
  },
  {
    title: "Lean and fast",
    desc: "Few plugins, optimized assets and 95+ Core Web Vitals as the target.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Design, security and growth together",
    desc: "One team for design, security, maintenance, SEO and marketing.",
    icon: <Rocket className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "You own everything",
    desc: "100% ownership of design, content and access. No lock-in.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
];

const caseStudies = [
  {
    title: "Plugin-heavy store",
    desc: "Redesigned on a lean WordPress theme. Pages are 62% faster.",
    image:
      "/images/services/wordpress-website-design-company/wordpress-case-1.webp",
    imageAlt: "WordPress business website design project",
  },
  {
    title: "Local service business",
    desc: "Restructured WordPress site moved from page three to page one.",
    image:
      "/images/services/wordpress-website-design-company/wordpress-case-2.webp",
    imageAlt: "WooCommerce store design project",
  },
  {
    title: "Maintained sites",
    desc: "99.9% uptime across sites on our maintenance plans.",
    image:
      "/images/services/wordpress-website-design-company/wordpress-case-3.webp",
    imageAlt: "WordPress redesign project",
  },
];

const pricingFactors = [
  {
    title: "Number of unique pages",
    desc: "Template pages cost less than fully unique layouts.",
    icon: <Layout className="w-5 h-5 text-primary" />,
  },
  {
    title: "Custom features",
    desc: "Booking, memberships and integrations add time.",
    icon: <Sliders className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "WooCommerce",
    desc: "Product volume, payments and shipping rules.",
    icon: <ShoppingCart className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Content and migration",
    desc: "Copywriting, photography and moving existing content.",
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
  "Blogs & Publishers",
];

const tools = [
  "WordPress",
  "WooCommerce",
  "Block editor",
  "Figma",
  "Google Analytics 4",
  "Search Console",
];

const engagementModels = [
  {
    title: "Fixed-Price Design",
    desc: "Defined scope, price and timeline. Full ownership on handover.",
    featured: false,
    icon: <Briefcase className="w-5 h-5 text-primary" />,
  },
  {
    title: "Design + Care",
    desc: "Your WordPress site designed, then maintained monthly. Month-to-month.",
    featured: true,
    icon: <ShieldCheck className="w-5 h-5 text-primary" />,
  },
  {
    title: "Redesign & Growth",
    desc: "Modernize your site, then grow it with SEO and marketing.",
    featured: false,
    icon: <RefreshCw className="w-5 h-5 text-[#3FC7B0]" />,
  },
];

const faqs = [
  {
    q: "What does a WordPress website design company do?",
    a: "A WordPress website design company plans, designs and builds your website on WordPress, including layouts, branding, mobile design, speed, SEO basics and training so you can edit it yourself.",
  },
  {
    q: "What are WordPress website design services?",
    a: "WordPress website design services include discovery, sitemap and wireframes, custom visual design, WordPress build, testing, editor training, launch and ongoing support.",
  },
  {
    q: "How much do WordPress website design services cost?",
    a: "It depends on the number of pages, custom features, e-commerce needs and content. We provide a fixed quote after a free consultation.",
  },
  {
    q: "How long does a WordPress website design project take?",
    a: "Timelines depend on scope. You receive a clear delivery date during discovery, before you sign.",
  },
  {
    q: "Custom theme or ready-made theme: which is better?",
    a: "A ready-made theme is cheaper and faster but looks generic and may carry unused code. A custom design suits brands that want to stand out and load fast.",
  },
  {
    q: "Will I be able to edit the site myself?",
    a: "Yes. We build with reusable blocks and give you editor training, so you can update content without breaking the layout.",
  },
  {
    q: "Can you redesign my existing WordPress website?",
    a: "Yes. We audit rankings first, map old URLs with redirects and keep what already works.",
  },
  {
    q: "Is a WordPress website secure?",
    a: "WordPress is secure when properly built and maintained. We harden every site and offer monthly security and maintenance.",
  },
  {
    q: "Do I own my WordPress website?",
    a: "Yes. You own the site, content, design and admin access. There is no lock-in.",
  },
];

export default function WordPressWebsiteDevelopmentServicePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentUrl, setCurrentUrl] = useState("");
  const [need, setNeed] = useState(needOptions[0]);
  const [budget, setBudget] = useState(budgetOptions[0]);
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
    const m = details.trim();
    if (!n || !/^\S+@\S+\.\S+$/.test(e) || !m) {
      setStatus({
        type: "error",
        message:
          "Please enter your name, a valid email and a short project description.",
      });
      return;
    }

    const body =
      `Name: ${n}\n` +
      `Email: ${e}\n` +
      `Phone: ${phone.trim()}\n` +
      `Website: ${currentUrl.trim()}\n` +
      `Need: ${need}\n` +
      `Budget: ${budget}\n` +
      `Details: ${m}`;

    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `WordPress website design request\n${body}`
    )}`;
    const safeName = n.replace(/[<>&]/g, "");

    setStatus({
      type: "success",
      safeName,
      message: `Thanks, ${safeName}! Your email app should open with your request ready to send. If it does not,`,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "WordPress Website Design Request"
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
                WordPress Website Design Company for Fast, Brand-Led Websites You Can Edit Yourself
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is a WordPress website design agency. Our WordPress website design services deliver unique, fast, SEO-ready websites designed around your brand and easy for your team to manage.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free WordPress Design Quote</span>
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
                    src="/images/services/wordpress-website-design-company/hero-wordpress-website-design.webp"
                    width={840}
                    height={640}
                    alt="WordPress website design company team designing a WordPress website"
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

      {/* ================= FREE WORDPRESS DESIGN QUOTE FORM ================= */}
      <section
        id="quote"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free WordPress Design Quote
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-5">
                Tell Us About Your WordPress Website Design Project
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Share your business, your goals and any sites you like. Our WordPress website design company will review your project and reply with ideas, a recommended approach and a clear quote.
              </p>

              <ul className="space-y-3.5 mb-6">
                {quoteChecklist.map((item) => (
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
                  Request your WordPress design quote
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wp-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="wp-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wp-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="wp-email"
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
                        htmlFor="wp-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="wp-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wp-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Current website (if any)
                      </label>
                      <input
                        id="wp-url"
                        type="text"
                        placeholder="https://example.com"
                        value={currentUrl}
                        onChange={(e) => setCurrentUrl(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="wp-need"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you need?
                    </label>
                    <select
                      id="wp-need"
                      value={need}
                      onChange={(e) => setNeed(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {needOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="wp-budget"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Budget range
                    </label>
                    <select
                      id="wp-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {budgetOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="wp-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Tell us about your project *
                    </label>
                    <textarea
                      id="wp-details"
                      rows={3}
                      placeholder="Your business, goals, pages you need, sites you like..."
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
                    <span>Get My Free Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500 text-center">
                    Your details are used only to respond to your request.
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
            A WordPress Website Design Company That Designs Around Your Brand, Not a Theme
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-slate-600 text-base sm:text-[17px] leading-relaxed">
              <p>
                WordPress powers a large share of the web because it is flexible, familiar and easy for non-technical teams to edit. The risk is that most WordPress sites look like their purchased theme, load slowly under plugin overload and feel the same as thousands of others.
              </p>
              <p>
                As a WordPress website design company, we avoid that. Our WordPress website design services start with your brand and customers, design every page in Figma, then apply the design to a lean, fast WordPress build that your team can manage without a developer.
              </p>
              <p>
                You get a site that looks like yours, loads quickly, ranks well and is simple to update.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/50">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/wordpress-website-design-company/wordpress-design-overview.webp"
                    width={600}
                    height={480}
                    alt="WordPress website design company team reviewing a WordPress website design"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= WHY WORDPRESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why WordPress
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Businesses Choose a WordPress Website
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyWordPressCards.map((card) => (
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
                Is WordPress the right choice for you?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Get a free consultation and an honest recommendation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free WordPress Design Quote</span>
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

      {/* ================= CUSTOM VS THEME TABLE ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Custom vs Theme
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Custom WordPress Design vs a Ready-Made Theme
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200/90 bg-white shadow-lg shadow-slate-200/40">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider">
                    Factor
                  </th>
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider text-slate-300">
                    Ready-made theme
                  </th>
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider text-[#3FC7B0]">
                    Custom WordPress design
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm sm:text-[15px]">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.factor}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-4 px-6 font-saira font-bold text-slate-900">
                      {row.factor}
                    </td>
                    <td className="py-4 px-6 text-slate-500">{row.theme}</td>
                    <td className="py-4 px-6 font-medium text-slate-900">
                      <span className="inline-flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0 stroke-[3]" />
                        <span>{row.custom}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ================= OUR SERVICES OVERVIEW ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Services
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our WordPress Website Design Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {servicesOverview.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-slate-50/60 border border-slate-200/85 hover:bg-white hover:border-primary/60 hover:shadow-xl hover:shadow-slate-200/60 p-6 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/70 group-hover:bg-primary/10 group-hover:border-primary/25 flex items-center justify-center mb-4 transition-colors">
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
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our WordPress Website Design Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl bg-white border border-slate-200/80 hover:border-primary/45 hover:shadow-lg hover:shadow-slate-200/50 p-6 transition-all"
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
                Ready to start discovery?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Book a free consultation and get a clear delivery date upfront.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free WordPress Design Quote</span>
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

      {/* ================= SECURITY & SEO ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9 max-w-3xl">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Security &amp; SEO
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Security, Speed and SEO Built Into Every WordPress Design
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {securitySeoCards.map((card) => (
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
        </Container>
      </section>

      {/* ================= DELIVERABLES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Deliverables
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              What You Receive at Handover
            </h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3.5 rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ================= WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9 max-w-3xl">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software as Your WordPress Website Design Agency
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyUsCards.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-50/70 border border-slate-200/85 hover:bg-white hover:border-primary/45 hover:shadow-lg hover:shadow-slate-200/50 p-6 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center mb-4">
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
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Results
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Recent WordPress Design Projects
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
                See our portfolio or tell us about your project.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free WordPress Design Quote</span>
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
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              What Affects the Cost of WordPress Website Design Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every project is different, so we quote after a short consultation. The main factors:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pricingFactors.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-50/70 border border-slate-200/85 hover:bg-white hover:border-primary/45 p-6 shadow-sm transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center mb-4">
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
            You get a fixed scope, price and delivery date before work starts. Larger sites can be phased so the most important pages launch first.
          </p>
        </Container>
      </section>

      {/* ================= INDUSTRIES & TOOLS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Industries &amp; Tools
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              WordPress Websites for Businesses Like Yours
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {industries.map((ind) => (
                <span
                  key={ind}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-slate-200/85 text-slate-800 hover:border-primary/50 hover:text-primary transition-colors"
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
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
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
                    : "bg-slate-50/70 border-slate-200/85 shadow-sm hover:bg-white hover:border-primary/40 hover:shadow-lg"
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center mb-4">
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
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 inline-flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                FAQ
                <span className="w-5 h-[2px] bg-primary" />
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
                WordPress Website Design Company FAQs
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
                        : "bg-white/80 border-slate-200/80 hover:border-slate-300"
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
            Ready to Work With a WordPress Website Design Company You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free design quote. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free WordPress Design Quote</span>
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
