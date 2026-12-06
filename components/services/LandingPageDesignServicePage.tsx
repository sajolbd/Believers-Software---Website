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
  Target,
  ShoppingBag,
  Megaphone,
  Cloud,
  Calendar,
  RefreshCw,
  FlaskConical,
  BarChart3,
  Type,
  ShieldCheck,
  Sparkles,
  FileText,
  Zap,
  Smartphone,
  Search,
  Rocket,
  Briefcase,
  Layout,
  Sliders,
  Layers,
  TrendingUp,
} from "lucide-react";

const heroChips = [
  "Lead generation",
  "Ad campaigns",
  "SaaS",
  "A/B testing",
  "Figma",
];

const heroStats = [
  { value: "95+", label: "Core Web Vitals" },
  { value: "1", label: "Goal per page" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "100%", label: "Design and code ownership" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free quote, no obligation",
  "Conversion tracking included",
  "Mobile-first and fast loading",
  "You own everything we make",
];

const heroSteps = [
  {
    title: "1. Share your offer",
    desc: "Tell us the goal, audience and traffic source.",
  },
  {
    title: "2. Get a clear plan",
    desc: "Page structure, quote and timeline in 1 day.",
  },
  {
    title: "3. Design, launch, improve",
    desc: "Tested and tracked from day one.",
  },
];

const quoteChecklist = [
  {
    label: "Goal review:",
    text: "leads, sales, sign-ups, bookings or downloads",
  },
  {
    label: "Offer and message:",
    text: "what to say and in what order",
  },
  {
    label: "Page structure:",
    text: "sections, proof and calls to action that convert",
  },
  {
    label: "Tracking plan:",
    text: "forms, events and conversion measurement",
  },
  {
    label: "Fixed quote and timeline:",
    text: "scope, price and delivery date upfront",
  },
];

const purposeOptions = [
  "Lead generation",
  "Product or service sales",
  "App or software sign-ups",
  "Event or webinar registration",
  "Ad campaign (Google / social)",
  "Redesign an existing landing page",
  "Not sure yet",
];

const pageCountOptions = [
  "1 page",
  "2 – 3 pages",
  "4 – 10 pages",
  "Ongoing, more than 10",
];

const budgetOptions = [
  "Not sure yet",
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $4,000",
  "$4,000+",
];

const comparisonRows = [
  {
    factor: "Goal",
    homepage: "Many goals at once",
    landing: "One clear action",
  },
  {
    factor: "Message",
    homepage: "General",
    landing: "Matched to the ad or offer",
  },
  {
    factor: "Navigation",
    homepage: "Many exits",
    landing: "Distractions removed",
  },
  {
    factor: "Testing",
    homepage: "Hard to test",
    landing: "Easy to A/B test",
  },
  {
    factor: "Tracking",
    homepage: "Mixed signals",
    landing: "Clean conversion data",
  },
  {
    factor: "Ad performance",
    homepage: "Lower relevance",
    landing: "Higher relevance, better results",
  },
];

const servicesOverview = [
  {
    href: "#l-lead",
    title: "Lead generation landing pages",
    desc: "Pages that turn visitors into enquiries, calls and form fills.",
    icon: <Target className="w-5 h-5 text-primary" />,
  },
  {
    href: "#l-sales",
    title: "Sales and product landing pages",
    desc: "Persuasive pages for products, offers and promotions.",
    icon: <ShoppingBag className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    href: "#l-ads",
    title: "Ad campaign landing pages",
    desc: "Pages matched to your Google and social ads for higher relevance.",
    icon: <Megaphone className="w-5 h-5 text-amber-500" />,
  },
  {
    href: "#l-saas",
    title: "SaaS and app landing pages",
    desc: "Clear pages that explain your product and drive sign-ups.",
    icon: <Cloud className="w-5 h-5 text-indigo-500" />,
  },
  {
    href: "#l-event",
    title: "Event and webinar pages",
    desc: "Registration pages that fill seats.",
    icon: <Calendar className="w-5 h-5 text-rose-500" />,
  },
  {
    href: "#l-redesign",
    title: "Landing page redesign",
    desc: "Fix an underperforming page using real visitor data.",
    icon: <RefreshCw className="w-5 h-5 text-emerald-600" />,
  },
  {
    href: "#l-testing",
    title: "A/B testing and optimization",
    desc: "Test headlines, layouts and offers to raise conversion rate.",
    icon: <FlaskConical className="w-5 h-5 text-blue-500" />,
  },
  {
    href: "#l-copy",
    title: "Copy and tracking setup",
    desc: "Persuasive copy plus conversion tracking and reporting.",
    icon: <BarChart3 className="w-5 h-5 text-primary" />,
  },
];

const detailedServiceSections = [
  {
    id: "l-lead",
    altBg: false,
    reversed: false,
    eyebrow: "Lead Generation",
    title: "Lead Generation Landing Pages That Fill Your Pipeline",
    desc: "For service businesses and B2B firms, the page must build enough trust that a visitor is willing to share their details. We design for exactly that moment.",
    bullets: [
      "Headline that matches the visitor's search or ad",
      "Short forms that ask only what you need",
      "Reviews, case studies and guarantees near the form",
      "Click-to-call and WhatsApp options for mobile visitors",
    ],
    bestFor: ["Service businesses", "B2B companies", "Consultants and clinics"],
    image: "/images/services/landing-page-design-services/landing-lead-generation.webp",
    imageAlt: "Lead generation landing page design",
  },
  {
    id: "l-sales",
    altBg: true,
    reversed: true,
    eyebrow: "Sales Pages",
    title: "Sales and Product Landing Pages That Close",
    desc: "A sales page has to answer doubts in the right order. We structure the story, proof and offer so the buyer feels confident clicking buy.",
    bullets: [
      "Benefit-led headline and clear offer",
      "Product visuals, features and comparisons",
      "Social proof, guarantees and FAQs that remove doubt",
      "Strong, repeated calls to action",
    ],
    bestFor: ["Product launches", "Promotions", "Direct-response offers"],
    image: "/images/services/landing-page-design-services/landing-sales-product.webp",
    imageAlt: "Sales and product landing page design",
  },
  {
    id: "l-ads",
    altBg: false,
    reversed: false,
    eyebrow: "Ad Campaigns",
    title: "Landing Pages Built for Google and Social Ad Campaigns",
    desc: "Ad traffic is expensive. A page that matches the ad message keeps visitors engaged and lowers your cost per lead.",
    bullets: [
      "Message match between ad, headline and offer",
      "Fast loading to protect ad spend",
      "Dedicated page for each campaign or audience",
      "Tracking set up for Google Ads and social platforms",
    ],
    bestFor: ["Google Ads", "Meta and social ads", "Seasonal campaigns"],
    image: "/images/services/landing-page-design-services/landing-ad-campaign.webp",
    imageAlt: "Landing page design for Google and social ad campaigns",
  },
  {
    id: "l-saas",
    altBg: true,
    reversed: true,
    eyebrow: "SaaS & Apps",
    title: "SaaS and App Landing Pages That Drive Sign-Ups",
    desc: "Software is hard to explain in seconds. We turn complex products into clear, visual stories that lead to a trial, demo or download.",
    bullets: [
      "Value proposition above the fold",
      "Product screenshots and short walkthroughs",
      "Pricing, feature and security sections",
      "Demo, trial and download flows",
    ],
    bestFor: ["SaaS products", "Mobile apps", "New software launches"],
    image: "/images/services/landing-page-design-services/landing-saas-app.webp",
    imageAlt: "SaaS and app landing page design",
  },
  {
    id: "l-event",
    altBg: false,
    reversed: false,
    eyebrow: "Events",
    title: "Event and Webinar Landing Pages That Fill Seats",
    desc: "Event pages have a deadline. We design clear, urgent pages that explain the value and make registering effortless.",
    bullets: [
      "Clear date, time, speaker and benefits",
      "Simple registration with minimal fields",
      "Countdown and urgency used honestly",
      "Confirmation and reminder flow setup",
    ],
    bestFor: ["Webinars", "Workshops", "Conferences"],
    image: "/images/services/landing-page-design-services/landing-event-webinar.webp",
    imageAlt: "Event and webinar landing page design",
  },
  {
    id: "l-redesign",
    altBg: true,
    reversed: true,
    eyebrow: "Redesign",
    title: "Landing Page Redesign Based on Real Visitor Data",
    desc: "If your page gets traffic but few conversions, the problem is usually message, trust or friction. We find which and redesign to fix it.",
    bullets: [
      "Review of analytics, heatmaps and form data",
      "Clearer message and stronger page hierarchy",
      "Reduced friction in forms and calls to action",
      "Faster, lighter, mobile-first rebuild",
    ],
    bestFor: [
      "Underperforming pages",
      "High bounce rates",
      "Pages with expensive ads",
    ],
    image: "/images/services/landing-page-design-services/landing-redesign.webp",
    imageAlt: "Landing page redesign for higher conversions",
  },
  {
    id: "l-testing",
    altBg: false,
    reversed: false,
    eyebrow: "A/B Testing",
    title: "A/B Testing and Conversion Optimization",
    desc: "Good pages become great through testing. We run structured experiments so changes are driven by results, not opinions.",
    bullets: [
      "Hypotheses based on visitor behavior",
      "Tests on headlines, layouts, offers and forms",
      "Statistically sound results before changes go live",
      "Monthly reporting on conversion gains",
    ],
    bestFor: [
      "Pages with steady traffic",
      "Teams spending on ads",
      "Performance-focused marketers",
    ],
    image: "/images/services/landing-page-design-services/landing-ab-testing.webp",
    imageAlt: "A/B testing and landing page conversion optimization",
  },
  {
    id: "l-copy",
    altBg: true,
    reversed: true,
    eyebrow: "Copy & Tracking",
    title: "Persuasive Copy and Conversion Tracking Setup",
    desc: "Design gets attention; copy and measurement get results. We write clear, benefit-led copy and set up tracking so you see what works.",
    bullets: [
      "Headlines, benefits and calls to action written for conversion",
      "Form and button event tracking",
      "Google Analytics 4 conversion setup",
      "Simple dashboards showing leads and cost per lead",
    ],
    bestFor: ["Pages needing copy", "Teams without analytics", "Campaign reporting"],
    image: "/images/services/landing-page-design-services/landing-copy-tracking.webp",
    imageAlt: "Landing page copywriting and conversion tracking",
  },
];

const anatomyCards = [
  {
    title: "A clear headline",
    desc: "Visitors should know what you offer and why it matters within seconds.",
    icon: <Type className="w-5 h-5 text-primary" />,
  },
  {
    title: "One goal, one call to action",
    desc: "No distracting menus or competing buttons.",
    icon: <Target className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Proof and trust",
    desc: "Reviews, logos, results and guarantees where doubt appears.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Benefits over features",
    desc: "Explain what the visitor gains, not just what the product does.",
    icon: <Sparkles className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "A short, easy form",
    desc: "Ask only for what you need to follow up.",
    icon: <FileText className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Speed and mobile-first",
    desc: "Fast loading and a layout built for phones.",
    icon: <Zap className="w-5 h-5 text-rose-500" />,
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Goal, audience, offer, traffic source and competitors.",
  },
  {
    num: "02",
    title: "Message & structure",
    desc: "Headline, page flow and copy outline agreed before design.",
  },
  {
    num: "03",
    title: "Design",
    desc: "Mobile-first layout in Figma, reviewed with you.",
  },
  {
    num: "04",
    title: "Build",
    desc: "Fast, lightweight page with forms and tracking connected.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "Testing across devices, then go-live with your campaign.",
  },
  {
    num: "06",
    title: "Test & improve",
    desc: "A/B tests and reporting to raise conversion rate over time.",
  },
];

const speedSeoCards = [
  {
    title: "Core Web Vitals",
    desc: "Built for a 95+ score so pages load quickly and keep ad costs down.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Mobile first",
    desc: "Designed for phones first, where most campaign traffic arrives.",
    icon: <Smartphone className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "SEO basics included",
    desc: "Clean structure, titles and metadata for pages meant to rank.",
    icon: <Search className="w-5 h-5 text-primary" />,
  },
  {
    title: "Tracking ready",
    desc: "Analytics, conversion events and ad pixels connected at launch.",
    icon: <BarChart3 className="w-5 h-5 text-emerald-600" />,
  },
];

const whyUsCards = [
  {
    title: "Conversion-led design",
    desc: "We design around one goal and measure the result, not just the look.",
    icon: <Target className="w-5 h-5 text-primary" />,
  },
  {
    title: "Design, build and marketing together",
    desc: "One landing page design agency for the page, the traffic and the tracking.",
    icon: <Rocket className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "You own everything",
    desc: "100% ownership of design files, code and accounts. No lock-in.",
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
    title: "Service business",
    desc: "Focused enquiry page with a short form and clear proof, built for local ad traffic.",
    image: "/images/services/landing-page-design-services/landing-case-1.webp",
    imageAlt: "Lead generation landing page design project",
  },
  {
    title: "E-commerce campaign",
    desc: "Lean campaign page that loads fast and keeps the buyer focused on one offer.",
    image: "/images/services/landing-page-design-services/landing-case-2.webp",
    imageAlt: "Product landing page design project",
  },
  {
    title: "SaaS launch",
    desc: "Product page rebuilt in Next.js. Load time now under 1.5 seconds.",
    image: "/images/services/landing-page-design-services/landing-case-3.webp",
    imageAlt: "SaaS landing page design project",
  },
];

const pricingFactors = [
  {
    title: "Number of pages",
    desc: "A single page costs less than a campaign with many variations.",
    icon: <Layout className="w-5 h-5 text-primary" />,
  },
  {
    title: "Copy and content",
    desc: "Whether you supply copy, photos and video or need them created.",
    icon: <FileText className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Features",
    desc: "Forms, calculators, booking and integrations.",
    icon: <Sliders className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Testing",
    desc: "One-time launch versus ongoing A/B testing and optimization.",
    icon: <FlaskConical className="w-5 h-5 text-amber-500" />,
  },
];

const industries = [
  "Local Services",
  "Professional Services",
  "Healthcare & Clinics",
  "E-commerce & Retail",
  "SaaS & Startups",
  "Education & Courses",
  "Real Estate",
  "Events & Hospitality",
];

const tools = [
  "Figma",
  "React",
  "Next.js",
  "Google Ads",
  "Meta Ads",
  "Google Analytics 4",
];

const engagementModels = [
  {
    title: "Single Landing Page",
    desc: "One focused page, designed, built and tracked. Fixed price.",
    featured: false,
    icon: <Layout className="w-5 h-5 text-primary" />,
  },
  {
    title: "Campaign Pack",
    desc: "A set of pages matched to different ads, audiences or offers.",
    featured: true,
    icon: <Layers className="w-5 h-5 text-primary" />,
  },
  {
    title: "Landing Page + Optimization",
    desc: "Pages plus monthly A/B testing and reporting. Month-to-month.",
    featured: false,
    icon: <TrendingUp className="w-5 h-5 text-[#3FC7B0]" />,
  },
];

const faqs = [
  {
    q: "What are landing page design services?",
    a: "Landing page design services cover planning, writing, designing, building and tracking a page built to get one specific action, such as a sign-up, enquiry or purchase.",
  },
  {
    q: "What does a landing page design company do?",
    a: "A landing page design company defines the goal and message, designs a persuasive layout, writes the copy, builds a fast mobile-friendly page and sets up conversion tracking.",
  },
  {
    q: "How much do landing page design services cost?",
    a: "It depends on the number of pages, copy needs and features. We provide a fixed quote after a free consultation.",
  },
  {
    q: "How long does it take to design a landing page?",
    a: "A single focused page is usually much quicker than a full website. You receive a clear delivery date before you sign.",
  },
  {
    q: "What is the difference between a landing page and a homepage?",
    a: "A homepage serves many visitors and goals. A landing page is built for one audience and one action, usually matched to a specific ad or campaign.",
  },
  {
    q: "Can you guarantee a conversion rate?",
    a: "No. Conversion depends on your offer, traffic quality and market. We design based on proven principles and improve through testing.",
  },
  {
    q: "Do you write the copy?",
    a: "Yes. We can write benefit-led copy, or work with copy you already have.",
  },
  {
    q: "Will my landing page work on mobile?",
    a: "Yes. Every page is designed mobile-first and tested on real devices.",
  },
  {
    q: "Do I own the landing page?",
    a: "Yes. You own the design files, code and accounts. There is no lock-in.",
  },
];

export default function LandingPageDesignServicePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentUrl, setCurrentUrl] = useState("");
  const [purpose, setPurpose] = useState(purposeOptions[0]);
  const [pageCount, setPageCount] = useState(pageCountOptions[0]);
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
          "Please enter your name, a valid email and a short description of your offer.",
      });
      return;
    }

    const body =
      `Name: ${n}\n` +
      `Email: ${e}\n` +
      `Phone: ${phone.trim()}\n` +
      `Website: ${currentUrl.trim()}\n` +
      `Purpose: ${purpose}\n` +
      `Pages: ${pageCount}\n` +
      `Budget: ${budget}\n` +
      `Details: ${m}`;

    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `Landing page design request\n${body}`
    )}`;
    const safeName = n.replace(/[<>&]/g, "");

    setStatus({
      type: "success",
      safeName,
      message: `Thanks, ${safeName}! Your email app should open with your request ready to send. If it does not,`,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Landing Page Design Request"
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
                Landing Page Design Services That Turn Your Traffic Into Leads and Sales
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is a landing page design company and agency. We design fast, focused, mobile-first landing pages around one goal, then track and test them so your ad spend works harder.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Landing Page Quote</span>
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
                    src="/images/services/landing-page-design-services/hero-landing-page-design.webp"
                    width={840}
                    height={640}
                    alt="Landing page design company designing a high-converting landing page"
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

      {/* ================= FREE LANDING PAGE QUOTE FORM ================= */}
      <section
        id="quote"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Landing Page Quote
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-5">
                Tell Us About Your Landing Page Project
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Share your offer, your audience and where your traffic comes from. Our landing page design company will reply with a recommended page structure, ideas to lift conversions and a fixed quote.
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
                  Request your landing page quote
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="lp-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="lp-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lp-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="lp-email"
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
                        htmlFor="lp-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="lp-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lp-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Website / existing page
                      </label>
                      <input
                        id="lp-url"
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
                      htmlFor="lp-purpose"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What is the page for?
                    </label>
                    <select
                      id="lp-purpose"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {purposeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="lp-pages"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        How many pages?
                      </label>
                      <select
                        id="lp-pages"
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
                        htmlFor="lp-budget"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Budget range
                      </label>
                      <select
                        id="lp-budget"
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
                  </div>

                  <div>
                    <label
                      htmlFor="lp-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Tell us about your offer *
                    </label>
                    <textarea
                      id="lp-details"
                      rows={3}
                      placeholder="What you sell, who it is for, where traffic comes from..."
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
            Landing Page Design Services Built to Convert Clicks Into Customers
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-slate-600 text-base sm:text-[17px] leading-relaxed">
              <p>
                A landing page has one job: persuade a visitor to take one specific action. When you are paying for traffic from ads, email or social media, a weak page quietly wastes that money, because visitors arrive and leave without acting.
              </p>
              <p>
                Our landing page design services focus on conversion. We shape the message, structure, design and speed of each page around a single goal, then set up tracking so you can see exactly what it delivers.
              </p>
              <p>
                As a landing page design agency that also runs SEO and digital marketing, we design pages that fit your campaigns and keep improving with real data.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/50">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/landing-page-design-services/landing-page-overview.webp"
                    width={600}
                    height={480}
                    alt="Landing page design company reviewing a landing page layout"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= WHY IT MATTERS TABLE ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why It Matters
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why a Dedicated Landing Page Beats Sending Traffic to Your Homepage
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
                    Homepage
                  </th>
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider text-[#3FC7B0]">
                    Dedicated landing page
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
                    <td className="py-4 px-6 text-slate-500">{row.homepage}</td>
                    <td className="py-4 px-6 font-medium text-slate-900">
                      <span className="inline-flex items-center gap-2">
                        <Check className="w-4 h-4 text-primary shrink-0 stroke-[3]" />
                        <span>{row.landing}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA Band */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#16213e] to-[#0f172a] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800 shadow-xl shadow-slate-900/15">
            <div>
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1.5">
                Spending money on ads?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Get a free quote and find out what a focused landing page can change.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Landing Page Quote</span>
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
              Our Landing Page Design Services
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

      {/* ================= ANATOMY ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Anatomy
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              What Makes a High-Converting Landing Page
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {anatomyCards.map((card) => (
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

      {/* ================= OUR PROCESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Landing Page Design Process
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
                Ready to launch a page that converts?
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
                <span>Get a Free Landing Page Quote</span>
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

      {/* ================= SPEED & SEO ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Speed &amp; SEO
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Fast, Mobile-First and Search-Ready
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {speedSeoCards.map((item) => (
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

      {/* ================= WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9 max-w-3xl">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software as Your Landing Page Design Company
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
              Recent Landing Page Projects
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
                Want a page like these?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                See our portfolio or tell us about your campaign.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Landing Page Quote</span>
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
              What Affects the Cost of Landing Page Design Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every page is different, so we quote after a short consultation. The main factors:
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
            You get a fixed scope, price and delivery date before work starts. We do not promise a specific conversion rate, because it depends on your offer, traffic and market, but we design and test to improve it.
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
              Landing Pages for Businesses Like Yours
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
                Landing Page Design Services FAQs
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
            Ready to Work With a Landing Page Design Agency You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free landing page quote. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Landing Page Quote</span>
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
