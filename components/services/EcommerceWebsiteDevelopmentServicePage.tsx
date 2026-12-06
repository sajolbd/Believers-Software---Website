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
  Code2,
  ShoppingCart,
  Zap,
  Building2,
  Store,
  Plug,
  RefreshCw,
  LifeBuoy,
  Search,
  CreditCard,
  ShieldCheck,
  ShoppingBag,
  BarChart3,
  Lock,
  Database,
  Layers,
  Package,
  Sliders,
  Briefcase,
  Rocket,
  GitBranch,
} from "lucide-react";

const heroChips = [
  "Custom stores",
  "WooCommerce",
  "Next.js",
  "B2B",
  "Marketplaces",
];

const heroStats = [
  { value: "95+", label: "Core Web Vitals" },
  { value: "100%", label: "Store and code ownership" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "99.9%", label: "Uptime on maintained sites" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free estimate, no obligation",
  "Honest platform advice",
  "Payments, shipping and tools connected",
  "You own your store and data",
];

const heroSteps = [
  {
    title: "1. Tell us about your store",
    desc: "What you sell and how you want to sell it.",
  },
  {
    title: "2. Get a clear plan",
    desc: "Platform, scope and quote in 1 day.",
  },
  {
    title: "3. Design, build, launch",
    desc: "Reviewed with you at every stage.",
  },
];

const estimateChecklist = [
  {
    label: "Platform advice:",
    text: "custom storefront or WooCommerce, whichever fits your business",
  },
  {
    label: "Feature plan:",
    text: "catalog, checkout, payments, shipping and integrations",
  },
  {
    label: "Store design direction:",
    text: "a layout built to convert browsers into buyers",
  },
  {
    label: "Launch plan:",
    text: "products, data migration and go-live checklist",
  },
  {
    label: "Fixed quote and timeline:",
    text: "scope, price and delivery date upfront",
  },
];

const needOptions = [
  "New ecommerce website",
  "Rebuild or redesign my store",
  "Migrate to a new platform",
  "B2B / wholesale store",
  "Marketplace / multi-vendor",
  "Integrations or custom features",
  "Not sure yet",
];

const productCountOptions = ["Under 50", "50 – 500", "500 – 5,000", "5,000+"];

const budgetOptions = [
  "Not sure yet",
  "Under $3,000",
  "$3,000 – $8,000",
  "$8,000 – $20,000",
  "$20,000+",
];

const platformComparisonRows = [
  {
    factor: "Best for",
    woo: "Small to mid-size catalogs, quick launch",
    custom: "High traffic, unique features, scale",
  },
  {
    factor: "Editing",
    woo: "Easy for your team",
    custom: "Admin built to your needs",
  },
  {
    factor: "Speed",
    woo: "Good when kept lean",
    custom: "Excellent by architecture",
  },
  {
    factor: "Flexibility",
    woo: "High through plugins",
    custom: "Maximum",
  },
  {
    factor: "Time to launch",
    woo: "Faster",
    custom: "Longer, more tailored",
  },
];

const servicesOverview = [
  {
    href: "#e-custom",
    title: "Custom ecommerce development",
    desc: "Tailor-made stores with the exact features and workflow your business needs.",
    icon: <Code2 className="w-5 h-5 text-primary" />,
  },
  {
    href: "#e-woo",
    title: "WooCommerce store development",
    desc: "Fast, flexible stores your team can manage easily.",
    icon: <ShoppingCart className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    href: "#e-headless",
    title: "Headless and Next.js storefronts",
    desc: "Lightning-fast storefronts for high-traffic and growing brands.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    href: "#e-b2b",
    title: "B2B and wholesale stores",
    desc: "Account pricing, bulk ordering and approval workflows.",
    icon: <Building2 className="w-5 h-5 text-indigo-500" />,
  },
  {
    href: "#e-market",
    title: "Marketplace and multi-vendor",
    desc: "Platforms where many sellers list and sell in one place.",
    icon: <Store className="w-5 h-5 text-rose-500" />,
  },
  {
    href: "#e-integrations",
    title: "Payments, shipping and integrations",
    desc: "Gateways, couriers, accounting, inventory and CRM connected.",
    icon: <Plug className="w-5 h-5 text-emerald-600" />,
  },
  {
    href: "#e-migrate",
    title: "Migration and redesign",
    desc: "Move or refresh your store without losing products, orders or rankings.",
    icon: <RefreshCw className="w-5 h-5 text-blue-500" />,
  },
  {
    href: "#e-support",
    title: "Store care and growth",
    desc: "Security, updates, speed, SEO and marketing after launch.",
    icon: <LifeBuoy className="w-5 h-5 text-primary" />,
  },
];

const detailedServiceSections = [
  {
    id: "e-custom",
    altBg: false,
    reversed: false,
    eyebrow: "Custom Ecommerce",
    title: "Custom Ecommerce Development Built Around Your Business",
    desc: "When off-the-shelf stores cannot handle your products, pricing or workflow, a custom build gives you full control and room to scale.",
    bullets: [
      "Custom product options, bundles and pricing rules",
      "Tailored checkout and order workflows",
      "Your own admin dashboard and reports",
      "Clean architecture ready for growth",
    ],
    bestFor: [
      "Unique catalogs",
      "Complex pricing",
      "Brands with special workflows",
    ],
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-custom.webp",
    imageAlt: "Custom ecommerce website development",
  },
  {
    id: "e-woo",
    altBg: true,
    reversed: true,
    eyebrow: "WooCommerce",
    title: "WooCommerce Store Development That Is Fast and Easy to Manage",
    desc: "WooCommerce gives you a flexible store your team can run without a developer. We build it lean, so it stays quick and does not drown in plugins.",
    bullets: [
      "Custom-designed storefront, not a stock theme",
      "Product, category and variation setup",
      "Payments, shipping and tax configuration",
      "Security hardening, backups and team training",
    ],
    bestFor: ["Small and mid-size stores", "Content-led brands", "Fast launches"],
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-woocommerce.webp",
    imageAlt: "WooCommerce store development",
  },
  {
    id: "e-headless",
    altBg: false,
    reversed: false,
    eyebrow: "Headless Storefronts",
    title: "Headless and Next.js Storefronts for Speed and Scale",
    desc: "A headless store separates the shopper-facing site from the back end. The result is faster pages, better SEO and freedom to design without limits.",
    bullets: [
      "Next.js storefront with near-instant page loads",
      "Flexible design with no theme restrictions",
      "Back end connected through secure APIs",
      "Built for high traffic and international growth",
    ],
    bestFor: [
      "High-traffic stores",
      "Growing brands",
      "Performance-critical shops",
    ],
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-headless.webp",
    imageAlt: "Headless Next.js ecommerce storefront development",
  },
  {
    id: "e-b2b",
    altBg: true,
    reversed: true,
    eyebrow: "B2B Ecommerce",
    title: "B2B and Wholesale Ecommerce Development",
    desc: "Business buyers need different tools from consumers. We build stores that handle account pricing, bulk orders and repeat purchasing smoothly.",
    bullets: [
      "Customer accounts with custom price lists",
      "Bulk order forms and quick reorder",
      "Quote requests and approval workflows",
      "Invoice, credit and ERP connections",
    ],
    bestFor: ["Wholesalers", "Distributors", "Manufacturers"],
    image: "/images/services/ecommerce-website-development-company/ecommerce-b2b.webp",
    imageAlt: "B2B and wholesale ecommerce development",
  },
  {
    id: "e-market",
    altBg: false,
    reversed: false,
    eyebrow: "Marketplace",
    title: "Marketplace and Multi-Vendor Store Development",
    desc: "A marketplace brings many sellers together. We build the vendor tools, commissions and trust features that make it work for everyone.",
    bullets: [
      "Vendor sign-up, dashboards and product management",
      "Commission and payout logic",
      "Reviews, ratings and dispute handling",
      "Scalable architecture for growing listings",
    ],
    bestFor: [
      "Marketplace startups",
      "Directories with sales",
      "Community platforms",
    ],
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-marketplace.webp",
    imageAlt: "Marketplace and multi-vendor ecommerce development",
  },
  {
    id: "e-integrations",
    altBg: true,
    reversed: true,
    eyebrow: "Integrations",
    title: "Payment, Shipping and Business System Integrations",
    desc: "A store that does not talk to your other systems creates manual work and mistakes. We connect everything so orders flow automatically.",
    bullets: [
      "Payment gateways for cards, wallets and local methods",
      "Courier and shipping rate integrations",
      "Accounting, inventory and CRM syncing",
      "Email and marketing tool connections",
    ],
    bestFor: [
      "Growing stores",
      "Multi-channel sellers",
      "Teams tired of manual work",
    ],
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-integrations.webp",
    imageAlt: "Ecommerce payment and shipping integrations",
  },
  {
    id: "e-migrate",
    altBg: false,
    reversed: false,
    eyebrow: "Migration & Redesign",
    title: "Ecommerce Migration and Redesign Without Losing Sales",
    desc: "Moving or redesigning a live store is risky if done carelessly. We plan the switch so products, customers, orders and rankings carry over.",
    bullets: [
      "Product, customer and order data migration",
      "301 redirects to protect search rankings",
      "New design based on real shopper behavior",
      "Staged launch and monitoring after go-live",
    ],
    bestFor: [
      "Outgrown platforms",
      "Slow, dated stores",
      "Rebranding businesses",
    ],
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-migration.webp",
    imageAlt: "Ecommerce migration and redesign",
  },
  {
    id: "e-support",
    altBg: true,
    reversed: true,
    eyebrow: "Care & Growth",
    title: "Store Care, Security and Growth After Launch",
    desc: "Launch is the start. We keep your store secure, fast and growing, and we can bring in SEO and marketing to drive buyers.",
    bullets: [
      "Updates, backups and malware protection",
      "Uptime and checkout monitoring",
      "Speed and conversion improvements",
      "SEO and digital marketing for more traffic",
    ],
    bestFor: ["Live stores", "Growing brands", "Busy owners"],
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-support.webp",
    imageAlt: "Ecommerce store maintenance and growth",
  },
];

const conversionFeatures = [
  {
    title: "Fast product pages",
    desc: "Clear images, pricing and stock info that load quickly on mobile.",
    icon: <Zap className="w-5 h-5 text-primary" />,
  },
  {
    title: "Search and filters",
    desc: "Shoppers find what they want in seconds.",
    icon: <Search className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Simple checkout",
    desc: "Fewer steps, guest checkout and clear costs with no surprises.",
    icon: <CreditCard className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Trust signals",
    desc: "Reviews, secure payment badges and clear return policies.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Abandoned cart recovery",
    desc: "Reminders that win back shoppers who left without buying.",
    icon: <ShoppingBag className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Analytics",
    desc: "Tracking so you see what sells and where shoppers drop off.",
    icon: <BarChart3 className="w-5 h-5 text-rose-500" />,
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Products, customers, goals and systems to connect.",
  },
  {
    num: "02",
    title: "Platform & plan",
    desc: "The right platform, features and a phased roadmap.",
  },
  {
    num: "03",
    title: "Store design",
    desc: "Storefront and checkout designed to convert, reviewed with you.",
  },
  {
    num: "04",
    title: "Development",
    desc: "Catalog, payments, shipping and integrations built and tested.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "Product import, test orders, tracking and go-live.",
  },
  {
    num: "06",
    title: "Grow",
    desc: "SEO, marketing and improvements based on real data.",
  },
];

const securitySpeedCards = [
  {
    title: "Payment security",
    desc: "Secure checkout, SSL and safe handling of customer data.",
    icon: <Lock className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Core Web Vitals",
    desc: "Built for a 95+ score so pages load quickly and rank well.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "SEO structure",
    desc: "Clean URLs, category and product schema, and search-friendly templates.",
    icon: <Search className="w-5 h-5 text-primary" />,
  },
  {
    title: "Backups and monitoring",
    desc: "Automatic backups and uptime checks so downtime is caught fast.",
    icon: <Database className="w-5 h-5 text-[#3FC7B0]" />,
  },
];

const whyUsCards = [
  {
    title: "Design, build and growth together",
    desc: "One team for store design, development, security, SEO and marketing.",
    icon: <Rocket className="w-5 h-5 text-primary" />,
  },
  {
    title: "Honest platform advice",
    desc: "We recommend what fits your budget and goals, not what we prefer to build.",
    icon: <Layers className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "You own everything",
    desc: "100% ownership of your store, code, data and accounts. No lock-in.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Fixed scope and price",
    desc: "Cost, scope and delivery date are agreed before work begins.",
    icon: <Briefcase className="w-5 h-5 text-amber-500" />,
  },
];

const caseStudies = [
  {
    title: "Plugin-heavy store",
    desc: "Rebuilt on a lean architecture. Pages are 62% faster, helping both checkout and rankings.",
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-case-1.webp",
    imageAlt: "Ecommerce website development project",
  },
  {
    title: "Next.js storefront",
    desc: "Rebuilt for speed. Load time now under 1.5 seconds.",
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-case-2.webp",
    imageAlt: "WooCommerce store development project",
  },
  {
    title: "Maintained stores",
    desc: "99.9% uptime across sites on our maintenance plans.",
    image:
      "/images/services/ecommerce-website-development-company/ecommerce-case-3.webp",
    imageAlt: "Headless ecommerce storefront project",
  },
];

const pricingFactors = [
  {
    title: "Platform choice",
    desc: "Custom builds cost more than configured platforms.",
    icon: <Layers className="w-5 h-5 text-primary" />,
  },
  {
    title: "Catalog size",
    desc: "Number of products, variations and categories.",
    icon: <Package className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Integrations",
    desc: "Payments, shipping, inventory, accounting and CRM.",
    icon: <Plug className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Custom features",
    desc: "B2B pricing, subscriptions, marketplaces and special workflows.",
    icon: <Sliders className="w-5 h-5 text-amber-500" />,
  },
];

const industries = [
  "Fashion & Apparel",
  "Electronics",
  "Beauty & Health",
  "Home & Furniture",
  "Food & Grocery",
  "B2B & Wholesale",
  "Digital Products",
  "Marketplaces",
];

const tools = [
  "WooCommerce",
  "Next.js",
  "Node.js",
  "REST APIs",
  "Figma",
  "Google Analytics 4",
];

const engagementModels = [
  {
    title: "Fixed-Price Store Build",
    desc: "Defined scope, price and timeline. Full ownership on handover.",
    featured: false,
    icon: <Briefcase className="w-5 h-5 text-primary" />,
  },
  {
    title: "Phased Build",
    desc: "Launch the core store first, then add features and integrations in stages.",
    featured: false,
    icon: <GitBranch className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Build + Care + Growth",
    desc: "Your store built, then maintained and grown with SEO and marketing. Month-to-month.",
    featured: true,
    icon: <Rocket className="w-5 h-5 text-primary" />,
  },
];

const faqs = [
  {
    q: "What does an ecommerce website development company do?",
    a: "An ecommerce website development company plans, designs and builds your online store, including product catalog, checkout, payments, shipping, integrations, security and speed, then supports it after launch.",
  },
  {
    q: "What are ecommerce website development services?",
    a: "Ecommerce website development services include platform selection, store design, development, payment and shipping setup, system integrations, migration, testing, launch and ongoing support.",
  },
  {
    q: "How much does ecommerce website development cost?",
    a: "It depends on the platform, catalog size, integrations and custom features. We provide a fixed quote after a free consultation.",
  },
  {
    q: "How long does it take to build an ecommerce website?",
    a: "Timelines depend on scope. A focused store can launch much sooner than a large custom platform. You get a clear delivery date before you sign.",
  },
  {
    q: "Should I choose WooCommerce or a custom store?",
    a: "WooCommerce suits smaller catalogs and teams who want easy editing and a quicker launch. A custom storefront suits high traffic, unique features and long-term scale. We advise after learning your goals.",
  },
  {
    q: "Can you migrate my existing store?",
    a: "Yes. We migrate products, customers and orders, set up redirects to protect rankings and monitor the switch.",
  },
  {
    q: "Can you connect my store to payments and shipping?",
    a: "Yes. We integrate payment gateways, couriers, accounting, inventory and CRM tools that fit your business.",
  },
  {
    q: "Will my store be fast and secure?",
    a: "Yes. We build for 95+ Core Web Vitals and include SSL, hardening and backups, with optional monthly maintenance.",
  },
  {
    q: "Do I own my store?",
    a: "Yes. You own the store, code, data and accounts. There is no lock-in.",
  },
];

export default function EcommerceWebsiteDevelopmentServicePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentUrl, setCurrentUrl] = useState("");
  const [need, setNeed] = useState(needOptions[0]);
  const [productCount, setProductCount] = useState(productCountOptions[0]);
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
          "Please enter your name, a valid email and a short description of your store.",
      });
      return;
    }

    const body =
      `Name: ${n}\n` +
      `Email: ${e}\n` +
      `Phone: ${phone.trim()}\n` +
      `Store: ${currentUrl.trim()}\n` +
      `Need: ${need}\n` +
      `Products: ${productCount}\n` +
      `Budget: ${budget}\n` +
      `Details: ${m}`;

    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `Ecommerce website request\n${body}`
    )}`;
    const safeName = n.replace(/[<>&]/g, "");

    setStatus({
      type: "success",
      safeName,
      message: `Thanks, ${safeName}! Your email app should open with your request ready to send. If it does not,`,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Ecommerce Website Estimate Request"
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
                Ecommerce Website Development Company That Builds Online Stores Built to Sell
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is an ecommerce website development company. Our ecommerce website development services deliver fast, secure, conversion-focused online stores, from product catalog to payments, shipping and growth.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Store Estimate</span>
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
                    src="/images/services/ecommerce-website-development-company/hero-ecommerce-website-development.webp"
                    width={840}
                    height={640}
                    alt="Ecommerce website development company building an online store"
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

      {/* ================= FREE STORE ESTIMATE FORM ================= */}
      <section
        id="quote"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Store Estimate
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-5">
                Tell Us About Your Ecommerce Website Project
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Share what you sell, how many products you have and how you want customers to buy. Our ecommerce website development company will reply with a recommended platform, a clear scope and a fixed quote.
              </p>

              <ul className="space-y-3.5 mb-6">
                {estimateChecklist.map((item) => (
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
                  Request your store estimate
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="ec-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="ec-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ec-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="ec-email"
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
                        htmlFor="ec-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="ec-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ec-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Current store (if any)
                      </label>
                      <input
                        id="ec-url"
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
                      htmlFor="ec-need"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you need?
                    </label>
                    <select
                      id="ec-need"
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="ec-products"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Number of products
                      </label>
                      <select
                        id="ec-products"
                        value={productCount}
                        onChange={(e) => setProductCount(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      >
                        {productCountOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="ec-budget"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Budget range
                      </label>
                      <select
                        id="ec-budget"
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
                      htmlFor="ec-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Tell us about your store *
                    </label>
                    <textarea
                      id="ec-details"
                      rows={3}
                      placeholder="What you sell, payment and shipping needs, systems to connect..."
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
                    <span>Get My Free Estimate</span>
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
            An Ecommerce Website Development Company Focused on Sales, Not Just Code
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-slate-600 text-base sm:text-[17px] leading-relaxed">
              <p>
                An online store has to do more than display products. It has to load fast, build trust, make buying effortless and connect to payments, shipping and stock. A store that is slow or confusing quietly loses sales every day.
              </p>
              <p>
                As an ecommerce website development company, we build stores around that goal. Our ecommerce website development services cover store design, development, payment and shipping setup, integrations and the speed and SEO work that brings in buyers.
              </p>
              <p>
                Because we also handle design, security, maintenance and marketing, your store is built to launch well and keep growing.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/50">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/ecommerce-website-development-company/ecommerce-development-overview.webp"
                    width={600}
                    height={480}
                    alt="Ecommerce website development company building an online store"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= PLATFORMS TABLE ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Platforms
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Custom Store or WooCommerce? We Recommend What Fits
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
                    WooCommerce store
                  </th>
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider text-[#3FC7B0]">
                    Custom storefront (Next.js)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm sm:text-[15px]">
                {platformComparisonRows.map((row) => (
                  <tr
                    key={row.factor}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-4 px-6 font-saira font-bold text-slate-900">
                      {row.factor}
                    </td>
                    <td className="py-4 px-6 text-slate-600">{row.woo}</td>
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

          <p className="mt-6 text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            We recommend after understanding your catalog, budget and growth plans, and we tell you honestly when the simpler option is enough.
          </p>

          {/* CTA Band */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#16213e] to-[#0f172a] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800 shadow-xl shadow-slate-900/15">
            <div>
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1.5">
                Not sure which platform is right?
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
                <span>Get a Free Store Estimate</span>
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
              Our Ecommerce Website Development Services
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

      {/* ================= CONVERSION ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Conversion
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Features That Turn Shoppers Into Buyers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {conversionFeatures.map((card) => (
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
              Our Ecommerce Website Development Process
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
                Ready to start your store?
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
                <span>Get a Free Store Estimate</span>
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

      {/* ================= SECURITY & SPEED ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Security &amp; Speed
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Secure, Fast and Search-Ready From Day One
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {securitySpeedCards.map((item) => (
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
              Why Choose Believers Software as Your Ecommerce Website Development Company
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
              Recent Ecommerce Projects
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
                See our portfolio or tell us about your store.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Store Estimate</span>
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
              What Affects the Cost of Ecommerce Website Development Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every store is different, so we quote after a short consultation. The main factors:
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
            You get a fixed scope, price and delivery date before work starts. Larger stores can launch in phases so the most important features go live first.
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
              Ecommerce Websites for Businesses Like Yours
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
                Ecommerce Website Development FAQs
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
            Ready to Work With an Ecommerce Website Development Company You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free store estimate. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Store Estimate</span>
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
