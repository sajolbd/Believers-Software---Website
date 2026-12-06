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
  Store,
  Building2,
  Wrench,
  Award,
  Rocket,
  RefreshCw,
  Target,
  LifeBuoy,
  Home,
  Layers,
  Users,
  Star,
  BookOpen,
  Mail,
  ShieldCheck,
  Zap,
  FileText,
  Sliders,
  Palette,
  Layout,
  Briefcase,
  TrendingUp,
} from "lucide-react";

const heroChips = [
  "Small business",
  "Corporate",
  "Service business",
  "Startups",
];

const heroStats = [
  { value: "95+", label: "Core Web Vitals" },
  { value: "100%", label: "Design and code ownership" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free quote, no obligation",
  "Fixed scope, price and date",
  "Mobile-first and SEO-ready",
  "You own everything we make",
];

const heroSteps = [
  {
    title: "1. Tell us about your business",
    desc: "Share your goals and the site you need.",
  },
  {
    title: "2. Get a clear plan",
    desc: "Page plan, quote and timeline in 1 day.",
  },
  {
    title: "3. Design, build, launch",
    desc: "Reviewed with you at every stage.",
  },
];

const quoteChecklist = [
  {
    label: "Goal review:",
    text: "leads, bookings, sales or credibility, whatever matters most",
  },
  {
    label: "Page plan:",
    text: "the pages your business actually needs",
  },
  {
    label: "Design direction:",
    text: "a look that fits your brand and customers",
  },
  {
    label: "Budget guidance:",
    text: "a plan that fits, with room to grow later",
  },
  {
    label: "Fixed quote and timeline:",
    text: "scope, price and delivery date upfront",
  },
];

const needOptions = [
  "New business website",
  "Small business website",
  "Website redesign",
  "Add pages or features",
  "Not sure yet",
];

const budgetOptions = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $8,000",
  "$8,000+",
];

const smallBusinessCards = [
  {
    title: "Right-sized scope",
    desc: "A focused set of pages that covers what customers look for, without paying for extras you do not need.",
    icon: <Layout className="w-5 h-5 text-primary" />,
  },
  {
    title: "Fixed price",
    desc: "You know the cost and delivery date before work starts. No surprise bills.",
    icon: <ShieldCheck className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Grow in phases",
    desc: "Launch the essentials first, then add pages, features and marketing as you grow.",
    icon: <TrendingUp className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Easy to manage",
    desc: "Simple updates for you, or we handle changes on a monthly plan.",
    icon: <Sliders className="w-5 h-5 text-amber-500" />,
  },
];

const servicesOverview = [
  {
    href: "#b-small",
    title: "Small business websites",
    desc: "Clean, affordable sites that make a strong first impression and bring in enquiries.",
    icon: <Store className="w-5 h-5 text-primary" />,
  },
  {
    href: "#b-corporate",
    title: "Corporate websites",
    desc: "Professional multi-page sites that build credibility with clients and partners.",
    icon: <Building2 className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    href: "#b-service",
    title: "Service business websites",
    desc: "Sites for service providers designed around quotes, bookings and trust.",
    icon: <Wrench className="w-5 h-5 text-indigo-500" />,
  },
  {
    href: "#b-professional",
    title: "Professional firm websites",
    desc: "Authority-building websites for consultants, lawyers, accountants and clinics.",
    icon: <Award className="w-5 h-5 text-amber-500" />,
  },
  {
    href: "#b-startup",
    title: "Startup websites",
    desc: "Launch-ready sites that explain your product and win early customers.",
    icon: <Rocket className="w-5 h-5 text-rose-500" />,
  },
  {
    href: "#b-redesign",
    title: "Business website redesign",
    desc: "Refresh an outdated site while keeping your search rankings.",
    icon: <RefreshCw className="w-5 h-5 text-emerald-600" />,
  },
  {
    href: "#b-landing",
    title: "Landing pages",
    desc: "Focused pages for ads and campaigns that turn clicks into enquiries.",
    icon: <Target className="w-5 h-5 text-blue-500" />,
  },
  {
    href: "#b-support",
    title: "Website care and support",
    desc: "Updates, security and changes after launch.",
    icon: <LifeBuoy className="w-5 h-5 text-primary" />,
  },
];

const detailedServiceSections = [
  {
    id: "b-small",
    altBg: false,
    reversed: false,
    eyebrow: "Small Business",
    title: "Small Business Website Design That Makes You Look Established",
    desc: "Customers judge a small business by its website. A clear, professional site builds trust quickly, even when you are just starting out.",
    bullets: [
      "Clear homepage that says what you do and who for",
      "Service, about and contact pages that answer common questions",
      "Mobile-friendly layout and fast loading",
      "Click-to-call, WhatsApp and enquiry buttons throughout",
    ],
    bestFor: ["Local shops", "Independent professionals", "New businesses"],
    image: "/images/services/business-website-design-services/business-small.webp",
    imageAlt: "Small business website design services",
  },
  {
    id: "b-corporate",
    altBg: true,
    reversed: true,
    eyebrow: "Corporate",
    title: "Corporate Website Design That Builds Credibility",
    desc: "Larger companies need a site that reflects their scale and reputation while staying easy to navigate for clients, partners and candidates.",
    bullets: [
      "Structured navigation for multiple services and audiences",
      "Leadership, case study and news sections",
      "Careers and investor-ready content areas",
      "Brand-consistent design across every page",
    ],
    bestFor: [
      "Established companies",
      "B2B firms",
      "Multi-department organizations",
    ],
    image: "/images/services/business-website-design-services/business-corporate.webp",
    imageAlt: "Corporate business website design",
  },
  {
    id: "b-service",
    altBg: false,
    reversed: false,
    eyebrow: "Service Businesses",
    title: "Service Business Website Design Built Around Enquiries",
    desc: "If you sell services, your website exists to get the phone ringing and the form filled. We design every page with that outcome in mind.",
    bullets: [
      "Individual service pages that target how customers search",
      "Quote and booking forms that are quick to complete",
      "Reviews, guarantees and proof near every call to action",
      "Local pages for the areas you serve",
    ],
    bestFor: [
      "Trades and home services",
      "Agencies",
      "Cleaning, repair and logistics",
    ],
    image: "/images/services/business-website-design-services/business-service.webp",
    imageAlt: "Service business website design that generates leads",
  },
  {
    id: "b-professional",
    altBg: true,
    reversed: true,
    eyebrow: "Professional Firms",
    title: "Professional Firm Website Design That Wins Trust",
    desc: "Clients choose professionals they trust. Your site should show expertise, credentials and results before anyone picks up the phone.",
    bullets: [
      "Team and credentials pages with clear photography",
      "Articles and guides that show real expertise",
      "Case studies and testimonials in context",
      "Consultation booking that is simple and private",
    ],
    bestFor: [
      "Consultants",
      "Legal and accounting firms",
      "Clinics and practices",
    ],
    image: "/images/services/business-website-design-services/business-professional.webp",
    imageAlt: "Professional firm website design",
  },
  {
    id: "b-startup",
    altBg: false,
    reversed: false,
    eyebrow: "Startups",
    title: "Startup Website Design That Explains and Converts",
    desc: "A startup website has seconds to explain a new idea. We craft clear messaging and a design that turns curiosity into sign-ups and early customers.",
    bullets: [
      "Sharp value proposition and product walkthrough",
      "Waitlist, demo and sign-up flows",
      "Investor-ready brand impression",
      "Built to evolve quickly as your product changes",
    ],
    bestFor: [
      "Early-stage companies",
      "SaaS products",
      "New product launches",
    ],
    image: "/images/services/business-website-design-services/business-startup.webp",
    imageAlt: "Startup website design",
  },
  {
    id: "b-redesign",
    altBg: true,
    reversed: true,
    eyebrow: "Redesign",
    title: "Business Website Redesign Without Losing Your Rankings",
    desc: "An old site can cost you customers, but a careless redesign can erase your search traffic. We redesign with both in mind.",
    bullets: [
      "Audit of what works and what is hurting results",
      "New structure and design based on how visitors really behave",
      "301 redirect mapping to preserve rankings and links",
      "Content improved and migrated, not just copied",
    ],
    bestFor: ["Dated websites", "Slow sites", "Rebranding businesses"],
    image: "/images/services/business-website-design-services/business-redesign.webp",
    imageAlt: "Business website redesign that protects SEO",
  },
  {
    id: "b-landing",
    altBg: false,
    reversed: false,
    eyebrow: "Landing Pages",
    title: "Landing Page Design for Ads and Campaigns",
    desc: "When you pay for traffic, every click counts. A focused landing page keeps visitors on one goal and makes the next step obvious.",
    bullets: [
      "One clear message and one call to action",
      "Fast loading to protect your ad spend",
      "Forms and tracking set up to measure results",
      "Variations ready for testing",
    ],
    bestFor: ["Google and social ads", "Promotions", "Lead generation"],
    image: "/images/services/business-website-design-services/business-landing.webp",
    imageAlt: "Business landing page design",
  },
  {
    id: "b-support",
    altBg: true,
    reversed: true,
    eyebrow: "Support",
    title: "Website Care and Support After Launch",
    desc: "Launch is the beginning. We keep your site secure, updated and improving so it keeps working for your business.",
    bullets: [
      "Security updates, backups and uptime monitoring",
      "Content and small design changes made for you",
      "Speed and SEO health checks",
      "Month-to-month, no lock-in",
    ],
    bestFor: [
      "Busy owners",
      "Teams without developers",
      "Growing businesses",
    ],
    image: "/images/services/business-website-design-services/business-support.webp",
    imageAlt: "Business website care and support",
  },
];

const essentialPages = [
  {
    title: "Home",
    desc: "A clear message, key services, proof and a strong call to action.",
    icon: <Home className="w-5 h-5 text-primary" />,
  },
  {
    title: "Services",
    desc: "A page per service, written for how customers search.",
    icon: <Layers className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "About",
    desc: "Your story, team and values. People buy from people.",
    icon: <Users className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Case studies and reviews",
    desc: "Real results and testimonials that reduce doubt.",
    icon: <Star className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Blog or resources",
    desc: "Helpful content that brings in search traffic.",
    icon: <BookOpen className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Contact and quote",
    desc: "Simple forms, phone, WhatsApp, map and hours.",
    icon: <Mail className="w-5 h-5 text-rose-500" />,
  },
];

const conversionFeatures = [
  {
    label: "Clear calls to action",
    text: "on every page, never hidden",
  },
  {
    label: "Click-to-call and WhatsApp",
    text: "buttons for mobile visitors",
  },
  {
    label: "Short enquiry forms",
    text: "that ask only what you need",
  },
  {
    label: "Trust signals:",
    text: "reviews, logos, certifications and guarantees",
  },
  {
    label: "Fast loading",
    text: "and mobile-first layouts",
  },
  {
    label: "Analytics and tracking",
    text: "so you see what brings enquiries",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Your business, customers, competitors and goals.",
  },
  {
    num: "02",
    title: "Page plan",
    desc: "Sitemap and content plan for what customers need.",
  },
  {
    num: "03",
    title: "Design",
    desc: "Brand-led layouts reviewed with you before any code.",
  },
  {
    num: "04",
    title: "Build",
    desc: "Fast, secure, mobile-friendly development with SEO included.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "Testing, tracking and go-live with no surprises.",
  },
  {
    num: "06",
    title: "Grow",
    desc: "Support, SEO and marketing to bring in more customers.",
  },
];

const whyUsCards = [
  {
    title: "Design, build and growth together",
    desc: "One team handles design, development, SEO and marketing, so your site is built to get found.",
    icon: <Rocket className="w-5 h-5 text-primary" />,
  },
  {
    title: "Fixed scope and price",
    desc: "No surprises. Cost, scope and delivery date are agreed upfront.",
    icon: <Briefcase className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "You own everything",
    desc: "100% ownership of design files, code, content and accounts. No lock-in.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Fast and secure",
    desc: "Built for 95+ Core Web Vitals with security and backups included.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
];

const caseStudies = [
  {
    title: "Local service business",
    desc: "Restructured site moved from page three to page one, with +140% organic traffic in 6 months.",
    image: "/images/services/business-website-design-services/business-case-1.webp",
    imageAlt: "Small business website design project",
  },
  {
    title: "E-commerce business",
    desc: "Rebuilt on a lean architecture. Pages are 62% faster.",
    image: "/images/services/business-website-design-services/business-case-2.webp",
    imageAlt: "Corporate website design project",
  },
  {
    title: "SaaS business",
    desc: "Rebuilt in Next.js. Load time now under 1.5 seconds.",
    image: "/images/services/business-website-design-services/business-case-3.webp",
    imageAlt: "Service business website design project",
  },
];

const pricingFactors = [
  {
    title: "Number of pages",
    desc: "A five-page site costs less than a thirty-page site.",
    icon: <Layout className="w-5 h-5 text-primary" />,
  },
  {
    title: "Features",
    desc: "Booking, quote calculators, portals and integrations add time.",
    icon: <Sliders className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Content",
    desc: "Whether you supply copy and photos or need them created.",
    icon: <FileText className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Design depth",
    desc: "Fully custom layouts take more design time than simpler ones.",
    icon: <Palette className="w-5 h-5 text-amber-500" />,
  },
];

const industries = [
  "Local Services",
  "Professional Services",
  "Healthcare & Clinics",
  "Real Estate",
  "Education",
  "Hospitality & Travel",
  "Construction & Trades",
  "Startups & SaaS",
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
    title: "Fixed-Price Website",
    desc: "Defined pages, price and timeline. Full ownership on handover.",
    featured: false,
    icon: <Briefcase className="w-5 h-5 text-primary" />,
  },
  {
    title: "Website + Growth",
    desc: "Your site built, then grown with SEO and marketing. Month-to-month.",
    featured: true,
    icon: <Rocket className="w-5 h-5 text-primary" />,
  },
  {
    title: "Redesign & Care",
    desc: "Refresh your current site and keep it updated with monthly support.",
    featured: false,
    icon: <RefreshCw className="w-5 h-5 text-[#3FC7B0]" />,
  },
];

const faqs = [
  {
    q: "What are business website design services?",
    a: "Business website design services cover planning, designing, building and launching a website for your company, including page structure, branding, mobile design, speed, SEO basics and ongoing support.",
  },
  {
    q: "What does a business website design company do?",
    a: "A business website design company plans your pages and message, designs the look, builds a fast and secure site, sets up tracking and often helps with SEO and marketing afterward.",
  },
  {
    q: "How much do small business website design services cost?",
    a: "It depends on the number of pages, features and content. We give a fixed quote after a free consultation, and you can start small and add pages later.",
  },
  {
    q: "How long does it take to build a business website?",
    a: "Timelines depend on scope. You receive a clear delivery date before you sign.",
  },
  {
    q: "What pages does my business website need?",
    a: "Most businesses need Home, Services, About, Contact and proof pages such as reviews or case studies. We recommend the right set for your goals.",
  },
  {
    q: "Will my website work on mobile?",
    a: "Yes. Every site is designed mobile-first and tested on real phones, tablets and desktops.",
  },
  {
    q: "Do I own my website?",
    a: "Yes. You own the design files, code, content and accounts. There is no lock-in.",
  },
  {
    q: "Can you help my website get found on Google?",
    a: "Yes. Every build includes SEO fundamentals, and we offer ongoing SEO and marketing if you want more traffic.",
  },
];

export default function BusinessWebsiteDesignServicePage() {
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
          "Please enter your name, a valid email and a short description of your business.",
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
      `Business website design request\n${body}`
    )}`;
    const safeName = n.replace(/[<>&]/g, "");

    setStatus({
      type: "success",
      safeName,
      message: `Thanks, ${safeName}! Your email app should open with your request ready to send. If it does not,`,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Business Website Design Quote Request"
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
                Business Website Design Services That Bring You More Customers
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is a business website design company. Our business website design services and small business website design services give you a fast, professional site that builds trust and turns visitors into enquiries.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Website Quote</span>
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
                    src="/images/services/business-website-design-services/hero-business-website-design.webp"
                    width={840}
                    height={640}
                    alt="Business website design company team designing a website"
                    priority
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>

          {/* 5 Stats Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 mt-10 sm:mt-12">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/10 hover:border-primary/45 p-4 transition-colors last:col-span-2 sm:last:col-span-1"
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

      {/* ================= FREE WEBSITE QUOTE FORM ================= */}
      <section
        id="quote"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Website Quote
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-5">
                Get a Free Business Website Design Quote
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Tell us about your business and what you want your website to do. We will reply with a recommended page structure, a fixed quote and a clear delivery date.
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
                  Request your free quote
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="bwd-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="bwd-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="bwd-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="bwd-email"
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
                        htmlFor="bwd-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="bwd-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="bwd-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Current website (if any)
                      </label>
                      <input
                        id="bwd-url"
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
                      htmlFor="bwd-need"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you need?
                    </label>
                    <select
                      id="bwd-need"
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
                      htmlFor="bwd-budget"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Budget range
                    </label>
                    <select
                      id="bwd-budget"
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
                      htmlFor="bwd-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Tell us about your business *
                    </label>
                    <textarea
                      id="bwd-details"
                      rows={3}
                      placeholder="What you do, who your customers are, pages you need..."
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
            Business Website Design Services That Turn Visitors Into Customers
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-slate-600 text-base sm:text-[17px] leading-relaxed">
              <p>
                Your website is your hardest-working salesperson. It is open every hour, it is the first impression for most customers, and it is where they decide whether to call, buy or move on to a competitor.
              </p>
              <p>
                Our business website design services focus on that job. We plan the pages, message and design around what your customers need to see, then build a fast, secure site that is ready to be found on Google.
              </p>
              <p>
                As a business website design company, we are also a full development and marketing team, so your site is built to generate enquiries, not just to look good.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/50">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/business-website-design-services/business-website-overview.webp"
                    width={600}
                    height={480}
                    alt="Business website design company reviewing a new website design"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SMALL BUSINESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Small Business
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              Small Business Website Design Services That Fit Your Budget
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              A small business does not need a huge site. It needs the right pages, built well, with room to grow. Our small business website design services focus on what brings in customers first.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {smallBusinessCards.map((card) => (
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
                Looking for small business website design services?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Tell us your budget and we will recommend what to build first.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Website Quote</span>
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
              Our Business Website Design Services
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

      {/* ================= PAGES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pages
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Pages Every Business Website Should Have
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {essentialPages.map((page) => (
              <div
                key={page.title}
                className="rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:border-primary/40 hover:bg-white hover:shadow-lg hover:shadow-slate-200/50 p-6 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center mb-4 shadow-sm">
                  {page.icon}
                </div>
                <h3 className="font-saira font-bold text-lg text-slate-900 mb-2">
                  {page.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {page.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= CONVERSION ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Conversion
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Features That Turn Visitors Into Leads
            </h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {conversionFeatures.map((item) => (
              <li
                key={item.label}
                className="flex items-start gap-3.5 rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  <b className="text-slate-900 font-bold">{item.label}</b>{" "}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ================= OUR PROCESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Business Website Design Process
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
                Ready to start?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Book a free consultation and get a clear delivery date.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Website Quote</span>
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

      {/* ================= WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9 max-w-3xl">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software as Your Business Website Design Company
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
              Recent Business Website Projects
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
                See our portfolio or tell us about your business.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Website Quote</span>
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
              What Affects the Cost of Business Website Design Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every business is different, so we quote after a short consultation. The main factors:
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
            You get a fixed price and delivery date before work starts. Many small businesses launch a lean first version and add pages over time.
          </p>
        </Container>
      </section>

      {/* ================= INDUSTRIES & TOOLS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Industries &amp; Tools
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Business Websites for Companies Like Yours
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
                Business Website Design Services FAQs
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
            Ready for Business Website Design Services You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free website quote. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Website Quote</span>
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
