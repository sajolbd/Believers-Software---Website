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
  Layout,
  ShoppingCart,
  Target,
  RefreshCw,
  Compass,
  Palette,
  Smartphone,
  Code2,
  Eye,
  Layers,
  ShieldCheck,
  Zap,
  Accessibility,
  Search,
  DollarSign,
  Sliders,
  FileText,
  Briefcase,
  Rocket,
  Sparkles,
} from "lucide-react";

const heroChips = ["UI/UX", "Figma", "React", "Next.js", "WordPress"];

const heroStats = [
  { value: "95+", label: "Core Web Vitals" },
  { value: "100%", label: "Design and code ownership" },
  { value: "+140%", label: "Organic traffic in 6 months" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free consultation, no obligation",
  "Fixed scope, price and date",
  "Designed and built by one team",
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

const consultationChecklist = [
  {
    label: "Goal review:",
    text: "what the site must achieve for your business",
  },
  {
    label: "Audience and competitors:",
    text: "who you are designing for and what to beat",
  },
  {
    label: "Design direction:",
    text: "look, feel and structure suited to your brand",
  },
  {
    label: "Platform advice:",
    text: "custom code or WordPress, whichever fits",
  },
  {
    label: "Fixed quote and timeline:",
    text: "scope, price and delivery date upfront",
  },
];

const needOptions = [
  "New custom website",
  "Website redesign",
  "E-commerce website design",
  "Landing page design",
  "Web app / dashboard UI design",
  "Not sure yet",
];

const budgetOptions = [
  "Not sure yet",
  "Under $1,500",
  "$1,500 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
];

const comparisonRows = [
  {
    factor: "Brand identity",
    template: "Looks like many others",
    custom: "Unique to your business",
  },
  {
    factor: "User experience",
    template: "Generic layouts",
    custom: "Designed around your customers' journey",
  },
  {
    factor: "Speed",
    template: "Often heavy with unused code",
    custom: "Lean code, only what you need",
  },
  {
    factor: "SEO",
    template: "Limited structure control",
    custom: "Structure planned for search",
  },
  {
    factor: "Flexibility",
    template: "Limited by the template",
    custom: "Any feature or layout you need",
  },
  {
    factor: "Scalability",
    template: "Hard to extend",
    custom: "Built to grow",
  },
];

const designServicesOverview = [
  {
    href: "#d-business",
    title: "Business website design",
    desc: "Corporate and service websites that build trust and generate enquiries.",
    icon: <Layout className="w-5 h-5 text-primary" />,
  },
  {
    href: "#d-ecom",
    title: "E-commerce website design",
    desc: "Online stores designed to guide shoppers from browsing to checkout.",
    icon: <ShoppingCart className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    href: "#d-landing",
    title: "Landing page design",
    desc: "Focused pages built to convert traffic from ads and campaigns.",
    icon: <Target className="w-5 h-5 text-indigo-500" />,
  },
  {
    href: "#d-redesign",
    title: "Website redesign",
    desc: "Modernize an outdated site while protecting your SEO and content.",
    icon: <RefreshCw className="w-5 h-5 text-amber-500" />,
  },
  {
    href: "#d-uiux",
    title: "UI/UX design",
    desc: "Research-led interfaces for websites, apps and dashboards.",
    icon: <Compass className="w-5 h-5 text-rose-500" />,
  },
  {
    href: "#d-system",
    title: "Brand-led design systems",
    desc: "Reusable styles and components that keep every page consistent.",
    icon: <Palette className="w-5 h-5 text-emerald-600" />,
  },
  {
    href: "#d-mobile",
    title: "Responsive and mobile design",
    desc: "Layouts designed mobile-first for every screen size.",
    icon: <Smartphone className="w-5 h-5 text-blue-500" />,
  },
  {
    href: "#d-build",
    title: "Design to development",
    desc: "Approved designs built pixel-accurately in code.",
    icon: <Code2 className="w-5 h-5 text-primary" />,
  },
];

const detailedServiceSections = [
  {
    id: "d-business",
    altBg: false,
    reversed: false,
    eyebrow: "Business Websites",
    title: "Business Website Design That Builds Trust and Generates Leads",
    desc: "Your business website should explain what you do in seconds, prove you are credible and make the next step obvious. We design it around exactly that journey.",
    bullets: [
      "Clear message and structure above the fold",
      "Trust signals, case studies and reviews placed where doubt appears",
      "Service pages designed to hold search-focused content",
      "Contact and quote paths that make enquiring easy",
    ],
    bestFor: ["Service companies", "Professional firms", "B2B businesses"],
    image: "/images/services/custom-website-design/design-business-website.webp",
    imageAlt: "Custom business website design for lead generation",
  },
  {
    id: "d-ecom",
    altBg: true,
    reversed: true,
    eyebrow: "E-commerce",
    title: "E-commerce Website Design That Turns Browsers Into Buyers",
    desc: "Online shoppers leave at the first sign of friction. We design stores that are easy to browse, trustworthy and quick to check out on any device.",
    bullets: [
      "Category and product pages built for clear comparison",
      "Fast, simple cart and checkout flow",
      "Mobile-first shopping experience",
      "WooCommerce or custom storefront, whichever fits",
    ],
    bestFor: [
      "Online retailers",
      "Brands going direct to consumer",
      "Product catalogs",
    ],
    image: "/images/services/custom-website-design/design-ecommerce.webp",
    imageAlt: "Custom e-commerce website design",
  },
  {
    id: "d-landing",
    altBg: false,
    reversed: false,
    eyebrow: "Landing Pages",
    title: "Landing Page Design Focused on Conversion",
    desc: "A landing page has one job. We design each one around a single goal, a clear message and a frictionless next step, then test and refine.",
    bullets: [
      "One focused message and a single call to action",
      "Layouts proven to hold attention on mobile",
      "Fast load times to protect ad spend",
      "Forms and tracking set up to measure results",
    ],
    bestFor: ["Ad campaigns", "Product launches", "Lead generation"],
    image: "/images/services/custom-website-design/design-landing-page.webp",
    imageAlt: "Landing page design for conversion",
  },
  {
    id: "d-redesign",
    altBg: true,
    reversed: true,
    eyebrow: "Redesign",
    title: "Website Redesign That Protects Your Rankings",
    desc: "An outdated site costs you trust and leads, but a careless redesign can wipe out your search traffic. We redesign with both in mind.",
    bullets: [
      "Audit of what works, what does not and what ranks today",
      "New structure and design based on real visitor behavior",
      "301 redirect mapping so rankings and links are preserved",
      "Content migration with improvements, not copy-paste",
    ],
    bestFor: ["Outdated sites", "Low-converting sites", "Rebrands"],
    image: "/images/services/custom-website-design/design-redesign.webp",
    imageAlt: "Website redesign that protects SEO rankings",
  },
  {
    id: "d-uiux",
    altBg: false,
    reversed: false,
    eyebrow: "UI/UX",
    title: "UI/UX Design Led by Research, Not Guesswork",
    desc: "Good design starts with understanding users. We map their goals and obstacles, then design flows and interfaces that remove friction.",
    bullets: [
      "User research, personas and journey mapping",
      "Wireframes and user flows tested early",
      "High-fidelity UI in Figma with clickable prototypes",
      "Usability review before development begins",
    ],
    bestFor: ["Web apps", "Dashboards", "Complex websites"],
    image: "/images/services/custom-website-design/design-ui-ux.webp",
    imageAlt: "UI/UX design for websites and web apps",
  },
  {
    id: "d-system",
    altBg: true,
    reversed: true,
    eyebrow: "Design Systems",
    title: "Brand-Led Design Systems That Keep Every Page Consistent",
    desc: "A design system turns your look and feel into reusable parts. New pages are faster to build and always stay on brand.",
    bullets: [
      "Color, typography and spacing rules matched to your brand",
      "Reusable buttons, forms, cards and page sections",
      "Documented components for your team and developers",
      "Easier updates as your site grows",
    ],
    bestFor: ["Growing sites", "Teams", "Multi-page websites"],
    image: "/images/services/custom-website-design/design-system.webp",
    imageAlt: "Brand-led website design system",
  },
  {
    id: "d-mobile",
    altBg: false,
    reversed: false,
    eyebrow: "Mobile Design",
    title: "Responsive and Mobile-First Website Design",
    desc: "Most visitors arrive on a phone. We design the small screen first so the experience is excellent everywhere, not just on desktop.",
    bullets: [
      "Layouts tested on real phones, tablets and desktops",
      "Tap-friendly navigation and forms",
      "Optimized images and fast loading on mobile networks",
      "Accessible text sizes and contrast",
    ],
    bestFor: ["Local businesses", "Stores", "Content sites"],
    image: "/images/services/custom-website-design/design-mobile.webp",
    imageAlt: "Responsive mobile-first website design",
  },
  {
    id: "d-build",
    altBg: true,
    reversed: true,
    eyebrow: "Design to Development",
    title: "Design to Development: Pixel-Accurate and Fast",
    desc: "Many projects lose quality when designs are handed to a separate developer. Ours are built by the same team, so the live site matches the approved design.",
    bullets: [
      "Approved Figma designs built exactly in code",
      "React and Next.js or WordPress, whichever suits the project",
      "SEO, speed and security built in from the start",
      "Full ownership of design files, code and content",
    ],
    bestFor: [
      "Projects needing exact design fidelity",
      "Performance-focused sites",
      "Brands with strict guidelines",
    ],
    image: "/images/services/custom-website-design/design-to-development.webp",
    imageAlt: "Design to development website build",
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
    title: "Strategy & sitemap",
    desc: "Page structure and user journeys planned before any visuals.",
  },
  {
    num: "03",
    title: "Wireframes",
    desc: "Layouts for every key page, reviewed with you.",
  },
  {
    num: "04",
    title: "Visual design",
    desc: "Brand-led UI designed in Figma, with revision rounds.",
  },
  {
    num: "05",
    title: "Development",
    desc: "Built in code with SEO, speed and security included.",
  },
  {
    num: "06",
    title: "Launch & growth",
    desc: "Testing, go-live and ongoing support.",
  },
];

const designPrinciples = [
  {
    title: "Clarity first",
    desc: "Visitors understand what you offer and what to do next without effort.",
    icon: <Eye className="w-5 h-5 text-primary" />,
  },
  {
    title: "Hierarchy and flow",
    desc: "Layout, spacing and contrast guide the eye to the action.",
    icon: <Layers className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Trust built in",
    desc: "Proof, reviews and credentials appear where they reduce doubt.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Speed is design",
    desc: "Fast pages are part of the experience and part of rankings.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Accessible to all",
    desc: "Readable contrast, keyboard navigation and clear labels.",
    icon: <Accessibility className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "SEO-aware structure",
    desc: "Headings, pages and content areas planned for search from day one.",
    icon: <Search className="w-5 h-5 text-rose-500" />,
  },
];

const deliverables = [
  "Approved UX wireframes and UI design files",
  "The complete, tested website live on your hosting",
  "Reusable design system and component library",
  "Analytics, Search Console and tracking configured",
  "Full ownership of design files, code, content and CMS",
  "Editor training and a short how-to guide",
];

const caseStudies = [
  {
    title: "Local service website",
    desc: "Restructured and redesigned, moving from page three to page one with +140% organic traffic in 6 months.",
    image: "/images/services/custom-website-design/design-case-1.webp",
    imageAlt: "Custom website design project for a service business",
  },
  {
    title: "E-commerce store",
    desc: "Redesigned on a lean theme. Pages are 62% faster.",
    image: "/images/services/custom-website-design/design-case-2.webp",
    imageAlt: "Custom e-commerce website design project",
  },
  {
    title: "SaaS platform",
    desc: "Rebuilt in Next.js. Load time now under 1.5 seconds.",
    image: "/images/services/custom-website-design/design-case-3.webp",
    imageAlt: "Custom SaaS website design project",
  },
];

const pricingFactors = [
  {
    title: "Number of unique pages",
    desc: "Template pages cost less than fully unique layouts.",
    icon: <Layout className="w-5 h-5 text-primary" />,
  },
  {
    title: "Functionality",
    desc: "Booking, portals, calculators and integrations add design and build time.",
    icon: <Sliders className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "E-commerce",
    desc: "Product volume, payments and shipping rules.",
    icon: <ShoppingCart className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Research and content",
    desc: "Brand work, copywriting, photography and migration.",
    icon: <FileText className="w-5 h-5 text-amber-500" />,
  },
];

const industries = [
  "E-commerce & Retail",
  "SaaS & Startups",
  "Local Services",
  "Healthcare & Clinics",
  "Professional Services",
  "Education & Nonprofits",
  "Real Estate",
  "Hospitality & Travel",
];

const tools = ["Figma", "React", "Next.js", "Node.js", "Google Analytics 4"];

const engagementModels = [
  {
    title: "Fixed-Price Project",
    desc: "Defined scope, price and timeline. Full ownership on handover.",
    featured: false,
    icon: <Briefcase className="w-5 h-5 text-primary" />,
  },
  {
    title: "Design + Growth",
    desc: "Your site designed and built, then grown with SEO and marketing. Month-to-month.",
    featured: true,
    icon: <Rocket className="w-5 h-5 text-primary" />,
  },
  {
    title: "Redesign & Recovery",
    desc: "Already have a site? Modernize it without losing rankings or content.",
    featured: false,
    icon: <RefreshCw className="w-5 h-5 text-[#3FC7B0]" />,
  },
];

const faqs = [
  {
    q: "What does a custom website design agency do?",
    a: "A custom website design agency plans, designs and builds a website from scratch around your brand, customers and goals, rather than adapting a pre-made template.",
  },
  {
    q: "What are custom website design services?",
    a: "Custom website design services include discovery and strategy, UX and wireframes, brand-led visual design, development, testing, launch and ongoing support.",
  },
  {
    q: "How much does custom website design cost?",
    a: "It depends on the number of unique pages, functionality, e-commerce needs and content. We provide a fixed quote after a free consultation.",
  },
  {
    q: "How long does custom website design take?",
    a: "Timelines depend on scope. You get a clear delivery date during discovery, before you sign.",
  },
  {
    q: "Custom design or a template: which is better?",
    a: "A template is cheaper and faster but looks generic and limits you. Custom design suits businesses that need to stand out, convert better or support special features.",
  },
  {
    q: "Will I own the design files and code?",
    a: "Yes. You own the design files, code, content and CMS. There is no lock-in.",
  },
  {
    q: "Can you redesign my website without hurting SEO?",
    a: "Yes. We audit rankings first, map old URLs with 301 redirects and preserve ranking content.",
  },
  {
    q: "Do you build the website as well as design it?",
    a: "Yes. As a design and development company, we build your approved designs in React, Next.js or WordPress.",
  },
];

export default function CustomWebsiteDesignServicePage() {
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
      `Custom website design request\n${body}`
    )}`;
    const safeName = n.replace(/[<>&]/g, "");

    setStatus({
      type: "success",
      safeName,
      message: `Thanks, ${safeName}! Your email app should open with your request ready to send. If it does not,`,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Custom Website Design Request"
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/35 text-primary font-mono text-xs font-bold uppercase tracking-widest mb-5">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Service · Custom Website Design</span>
              </div>

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-saira font-bold text-white leading-[1.14] tracking-tight mb-5">
                Custom Website Design Agency for Brands That Refuse to Look Like Everyone Else
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is a custom website design company. Our custom website design services deliver unique, fast, SEO-ready websites designed around your brand and your customers, and built by the same team.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Design Consultation</span>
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
                    src="/images/services/custom-website-design/hero-custom-website-design.webp"
                    width={840}
                    height={640}
                    alt="Custom website design agency team designing a website"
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

      {/* ================= FREE DESIGN CONSULTATION FORM ================= */}
      <section
        id="quote"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Design Consultation
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-5">
                Tell Us About Your Custom Website Design Project
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Share your business, your goals and any sites you like. Our custom website design agency will review your project and reply with ideas, a recommended approach and a clear quote.
              </p>

              <ul className="space-y-3.5 mb-6">
                {consultationChecklist.map((item) => (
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
                  Request your design consultation
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cwd-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="cwd-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cwd-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="cwd-email"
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
                        htmlFor="cwd-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="cwd-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cwd-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Current website (if any)
                      </label>
                      <input
                        id="cwd-url"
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
                      htmlFor="cwd-need"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you need?
                    </label>
                    <select
                      id="cwd-need"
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
                      htmlFor="cwd-budget"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Budget range
                    </label>
                    <select
                      id="cwd-budget"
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
                      htmlFor="cwd-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Tell us about your project *
                    </label>
                    <textarea
                      id="cwd-details"
                      rows={3}
                      placeholder="Your business, goals, number of pages, sites you like..."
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
                    <span>Get My Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500 font-mono">
                    Your details are used only to respond to your request.
                  </p>

                  {status && (
                    <div
                      role="status"
                      className={`rounded-xl p-3.5 text-sm border-l-4 ${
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
                          className="font-bold text-primary underline"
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
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Overview
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              A Custom Website Design Agency That Designs Around Your Brand and Customers
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                Your website is often the first thing a customer sees and the main thing they judge you by. A template looks like everyone else&apos;s and is built around the template&apos;s limits, not your goals.
              </p>
              <p>
                As a custom website design agency, we start from a blank canvas. Our custom website design services cover strategy, UX, visual design and a build that is fast, secure and ready to rank, so the site looks distinctive and also works as a sales tool.
              </p>
              <p>
                Because we are a full design and development company, the designers and developers work together, and nothing is lost between a beautiful mockup and the live site.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/custom-website-design/custom-design-agency-overview.webp"
                    width={600}
                    height={480}
                    alt="Custom website design agency team presenting a website design"
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= WHY CUSTOM (COMPARISON TABLE) ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Custom
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Custom Website Design vs Template: The Real Difference
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200/90 bg-white shadow-sm">
            <table className="w-full text-left border-collapse text-sm sm:text-[15px]">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="py-4 px-5 font-saira font-bold">Factor</th>
                  <th className="py-4 px-5 font-saira font-bold text-slate-300">
                    Template site
                  </th>
                  <th className="py-4 px-5 font-saira font-bold text-primary">
                    Custom website design
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.factor}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-4 px-5 font-saira font-bold text-slate-900">
                      {row.factor}
                    </td>
                    <td className="py-4 px-5 text-slate-600">{row.template}</td>
                    <td className="py-4 px-5 font-semibold text-slate-900">
                      {row.custom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Want a website that stands out?
              </h3>
              <p className="text-sm text-slate-300">
                Get a free design consultation and a clear recommendation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Design Consultation</span>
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

      {/* ================= OUR SERVICES OVERVIEW ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Services
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Custom Website Design Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {designServicesOverview.map((svc) => (
              <a
                key={svc.href}
                href={svc.href}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                    {svc.icon}
                  </div>
                  <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {svc.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-primary uppercase tracking-wider group-hover:gap-2 transition-all">
                  Learn more →
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= 8 DETAILED SERVICE SPLIT SECTIONS ================= */}
      {detailedServiceSections.map((sec) => (
        <section
          key={sec.id}
          id={sec.id}
          className={`py-14 sm:py-16 lg:py-20 border-b border-slate-100 ${
            sec.altBg
              ? "bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80"
              : "bg-white"
          }`}
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div
                className={`lg:col-span-7 ${
                  sec.reversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-primary" />
                  {sec.eyebrow}
                </div>
                <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[38px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                  {sec.title}
                </h2>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                  {sec.desc}
                </p>

                <ul className="space-y-3 mb-6">
                  {sec.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-slate-700 font-medium"
                    >
                      <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-6">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                    Best for:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sec.bestFor.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full text-xs font-saira font-semibold bg-slate-100 border border-slate-200/80 text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href="#estimate"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
                >
                  <span>Get an Estimate for This</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div
                className={`lg:col-span-5 ${
                  sec.reversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                  <div className="rounded-2xl overflow-hidden">
                    <Image
                      src={sec.image}
                      width={720}
                      height={560}
                      alt={sec.imageAlt}
                      loading="lazy"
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
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Custom Website Design Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <span className="inline-block font-mono text-xs font-extrabold tracking-widest px-3 py-1 rounded-full bg-primary/10 text-primary mb-4">
                  {step.num}
                </span>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#3FC7B0]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Ready to start discovery?
              </h3>
              <p className="text-sm text-slate-300">
                Book a free consultation and get a clear delivery date upfront.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Design Consultation</span>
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

      {/* ================= DESIGN PRINCIPLES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Design Principles
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Principles Behind Our Custom Website Design
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {designPrinciples.map((item) => (
              <div
                key={item.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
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

      {/* ================= DELIVERABLES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Deliverables
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              What You Receive at Handover
            </h2>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-50/70 border border-slate-200/80 border-l-4 border-l-primary">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-slate-800 font-medium"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ================= RESULTS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Results
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Recent Custom Design Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs) => (
              <div
                key={cs.title}
                className="group rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <figure className="p-2 bg-slate-50 border-b border-slate-100">
                  <div className="rounded-2xl overflow-hidden">
                    <Image
                      src={cs.image}
                      width={600}
                      height={400}
                      alt={cs.imageAlt}
                      loading="lazy"
                      className="w-full h-auto object-cover block group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                </figure>
                <div className="p-6 flex-grow">
                  <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                    {cs.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cs.desc}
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
                See more of our work or tell us about your project.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Design Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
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
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              What Affects the Cost of Custom Website Design
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every project is different, so we quote after the consultation. The main factors:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {pricingFactors.map((item) => (
              <div
                key={item.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed flex items-start gap-2.5">
            <DollarSign className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <span>
              You get a fixed scope, price and delivery date before work starts. Larger sites can be phased so the most important pages launch first.
            </span>
          </p>
        </Container>
      </section>

      {/* ================= INDUSTRIES & TOOLS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Industries &amp; Tools
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Custom Websites for Businesses Like Yours
            </h2>
          </div>

          <div className="space-y-5">
            <div className="flex flex-wrap gap-2.5">
              {industries.map((ind) => (
                <span
                  key={ind}
                  className="px-4 py-2 rounded-full text-sm font-saira font-semibold bg-white border border-slate-200/90 text-slate-800 shadow-xs hover:border-primary/40 hover:text-primary transition-colors"
                >
                  {ind}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 rounded-full text-xs font-mono font-bold bg-slate-900 text-white border border-slate-800"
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
                className={`group p-7 rounded-3xl bg-white border shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden ${
                  model.featured
                    ? "border-primary/50 shadow-md shadow-primary/5"
                    : "border-slate-200/80 hover:border-primary/40"
                }`}
              >
                {model.featured && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-amber-500 to-[#3FC7B0]" />
                )}
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-5 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {model.icon}
                </div>
                <h3 className="text-xl font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2.5">
                  {model.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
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
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              FAQ
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Custom Website Design FAQs
            </h2>
          </div>

          <div className="max-w-4xl space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border bg-white transition-all overflow-hidden ${
                    isOpen
                      ? "border-primary/40 shadow-md shadow-primary/5"
                      : "border-slate-200/80 hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-saira font-bold text-slate-900 text-base sm:text-lg hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm sm:text-[15px] text-slate-600 leading-relaxed border-t border-slate-100">
                          <p className="pt-4">{faq.a}</p>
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

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white text-center relative overflow-hidden">
        <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[320px] rounded-full bg-primary/15 blur-[120px] pointer-events-none" />
        <Container className="relative z-10">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-saira font-bold text-white leading-tight max-w-3xl mx-auto mb-4">
            Ready to Work With a Custom Website Design Agency You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Get a free design consultation. No obligation, and we reply within 1 business day.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Design Consultation</span>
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
          <p className="mt-7 text-xs sm:text-sm font-mono text-slate-400">
            hello@believerssoftware.com · +880 1716 878931 · House No 1787, Merul Badda, Dhaka 1212
          </p>
        </Container>
      </section>

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/8801716878931"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25d366] hover:bg-[#20bd5a] text-white font-saira font-bold text-sm shadow-xl shadow-black/25 transition-all hover:scale-105"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
