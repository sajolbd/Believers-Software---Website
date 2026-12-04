"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Container from "components/shared/Container";
import { AnimatedStatText } from "components/shared/AnimatedNumber";
import {
  ArrowRight,
  CheckCircle2,
  Check,
  Sparkles,
  MessageCircle,
  Phone,
  Plus,
  Minus,
  ShieldCheck,
  Zap,
  Search,
  Activity,
  DollarSign,
  HeartHandshake,
  RefreshCw,
  HardDrive,
  PenTool,
  BarChart3,
  Wrench,
  Globe,
  ShoppingCart,
  Code2,
  FolderSync,
  FileText,
  Unlock,
  Layers,
  Gauge,
  AlertCircle,
  Award,
  Shield,
  Rocket,
} from "lucide-react";

const heroChips = ["Updates", "Security", "Backups", "Speed", "Monitoring"];

const heroStats = [
  { value: "99.9%", label: "Uptime on maintained sites" },
  { value: "95+", label: "Core Web Vitals" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "100%", label: "Ownership of your site" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free health check, no obligation",
  "Tested backups, not just stored",
  "Fixed monthly cost",
  "Month-to-month, no lock-in",
];

const heroSteps = [
  {
    title: "1. Free health check",
    desc: "We review updates, security, speed and backups.",
  },
  {
    title: "2. Fixed quote",
    desc: "Clear plan and monthly price in 1 day.",
  },
  {
    title: "3. We take care of it",
    desc: "Maintained, monitored and reported monthly.",
  },
];

const checkupChecklist = [
  {
    label: "Updates review:",
    text: "outdated core, themes, plugins and libraries",
  },
  {
    label: "Security check:",
    text: "vulnerabilities, malware signs and login protection",
  },
  {
    label: "Speed check:",
    text: "load time and Core Web Vitals",
  },
  {
    label: "Backup check:",
    text: "whether you could actually restore your site today",
  },
  {
    label: "SEO and uptime:",
    text: "broken links, errors and indexing problems",
  },
];

const siteTypeOptions = [
  "WordPress",
  "WooCommerce store",
  "Custom (React / Next.js / other)",
  "Other / not sure",
];

const needOptions = [
  "Full monthly maintenance",
  "Security and backups",
  "Speed improvement",
  "Content and small updates",
  "Fix a current problem",
];

const whyMaintenanceCards = [
  {
    title: "Security",
    desc: "Most hacks exploit outdated plugins and software. Regular updates close those gaps.",
    icon: <ShieldCheck className="w-5 h-5 text-primary" />,
  },
  {
    title: "Speed",
    desc: "Sites slow down as content, plugins and traffic grow. Ongoing tuning keeps them fast.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "SEO",
    desc: "Broken links, errors and slow pages quietly cost you rankings and enquiries.",
    icon: <Search className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Reliability",
    desc: "Monitoring and backups mean downtime is caught and fixed quickly.",
    icon: <Activity className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Lower cost",
    desc: "A small monthly plan costs far less than emergency cleanup or a rebuild.",
    icon: <DollarSign className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Peace of mind",
    desc: "You focus on your business while we look after the site.",
    icon: <HeartHandshake className="w-5 h-5 text-rose-500" />,
  },
];

const includedServices = [
  {
    href: "#m-updates",
    title: "Updates and compatibility",
    desc: "Core, theme, plugin and library updates, tested before going live.",
    icon: <RefreshCw className="w-5 h-5 text-primary" />,
  },
  {
    href: "#m-security",
    title: "Security and malware protection",
    desc: "Firewall, login protection, scanning and fast response to threats.",
    icon: <ShieldCheck className="w-5 h-5 text-rose-500" />,
  },
  {
    href: "#m-backups",
    title: "Backups and recovery",
    desc: "Automatic off-site backups and tested restores.",
    icon: <HardDrive className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    href: "#m-speed",
    title: "Speed and performance",
    desc: "Image, caching and code tuning for better Core Web Vitals.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    href: "#m-monitor",
    title: "Monitoring and uptime",
    desc: "24-hour watch with alerts when something breaks.",
    icon: <Activity className="w-5 h-5 text-emerald-500" />,
  },
  {
    href: "#m-content",
    title: "Content and small changes",
    desc: "Text, image, page and menu updates made for you.",
    icon: <PenTool className="w-5 h-5 text-indigo-500" />,
  },
  {
    href: "#m-seo",
    title: "SEO and analytics health",
    desc: "Broken links, indexing errors, tracking and monthly reporting.",
    icon: <BarChart3 className="w-5 h-5 text-blue-500" />,
  },
  {
    href: "#m-support",
    title: "Bug fixes and support",
    desc: "Fast fixes when something stops working.",
    icon: <Wrench className="w-5 h-5 text-purple-500" />,
  },
];

const detailSections = [
  {
    id: "m-updates",
    alt: false,
    rev: false,
    eyebrow: "Updates",
    title: "Updates and Compatibility Management",
    desc: "Outdated software is the most common reason websites break or get hacked. We keep everything current without breaking your live site.",
    bullets: [
      "Core, theme and plugin updates after compatibility checks",
      "Staging tests for major updates before they reach your live site",
      "Removal of unused and abandoned plugins",
      "Plain-language notes on what changed",
    ],
    tags: ["WordPress sites", "WooCommerce stores", "Next.js and custom sites"],
    image: "/images/services/maintenance/maintenance-updates.webp",
    imageAlt: "Website updates and plugin management",
  },
  {
    id: "m-security",
    alt: true,
    rev: true,
    eyebrow: "Security",
    title: "Security and Malware Protection",
    desc: "Prevention is cheaper than cleanup. We harden your site and watch it so threats are blocked or caught early.",
    bullets: [
      "Firewall and bot protection",
      "Two-factor login and limited login attempts",
      "Regular malware scans and file change alerts",
      "Cleanup and root-cause fix if an infection is found",
    ],
    tags: ["Business sites", "Stores", "Membership sites"],
    image: "/images/services/maintenance/maintenance-security.webp",
    imageAlt: "Website security and malware protection",
  },
  {
    id: "m-backups",
    alt: false,
    rev: false,
    eyebrow: "Backups",
    title: "Backups and Disaster Recovery",
    desc: "A backup you have never restored is only a hope. We keep automatic off-site copies and test that they actually work.",
    bullets: [
      "Daily or scheduled automatic backups",
      "Off-site storage separate from your hosting",
      "Tested restores, not just stored files",
      "Fast recovery after an error, hack or failed update",
    ],
    tags: [
      "Sites that change often",
      "Stores with orders",
      "Anyone without a tested backup",
    ],
    image: "/images/services/maintenance/maintenance-backups.webp",
    imageAlt: "Website backup and disaster recovery",
  },
  {
    id: "m-speed",
    alt: true,
    rev: true,
    eyebrow: "Performance",
    title: "Speed and Performance Optimization",
    desc: "Slow sites lose visitors and rankings. We keep your pages quick as your content and traffic grow.",
    bullets: [
      "Image compression and modern formats",
      "Caching, script and font optimization",
      "Database cleanup and server checks",
      "Core Web Vitals monitoring with a target of 95+",
    ],
    tags: ["Slow sites", "Image-heavy sites", "Stores and blogs"],
    image: "/images/services/maintenance/maintenance-speed.webp",
    imageAlt: "Website speed and Core Web Vitals optimization",
  },
  {
    id: "m-monitor",
    alt: false,
    rev: false,
    eyebrow: "Monitoring",
    title: "Uptime Monitoring and Alerts",
    desc: "You should hear about a problem from us, not from a customer. We watch your site around the clock and act when something changes.",
    bullets: [
      "Uptime checks with instant alerts",
      "SSL and domain expiry reminders",
      "Form and checkout checks so enquiries and sales do not silently fail",
      "Incident response and a clear report afterwards",
    ],
    tags: ["Lead-generation sites", "Online stores", "Booking websites"],
    image: "/images/services/maintenance/maintenance-monitoring.webp",
    imageAlt: "Website uptime monitoring and alerts",
  },
  {
    id: "m-content",
    alt: true,
    rev: true,
    eyebrow: "Content Updates",
    title: "Content Updates and Small Changes Made for You",
    desc: "No need to wrestle with the editor. Send us what to change and we update it quickly and consistently.",
    bullets: [
      "Text, image, banner and page updates",
      "New pages and blog post publishing",
      "Menu, footer and form changes",
      "Monthly allowance of small design tweaks",
    ],
    tags: ["Busy owners", "Marketing teams", "Frequently changing sites"],
    image: "/images/services/maintenance/maintenance-content.webp",
    imageAlt: "Website content updates and small changes",
  },
  {
    id: "m-seo",
    alt: false,
    rev: false,
    eyebrow: "SEO & Analytics",
    title: "SEO and Analytics Health Checks",
    desc: "Technical issues quietly erode traffic. We watch for the problems that hurt search visibility and report on the numbers that matter.",
    bullets: [
      "Broken link and error monitoring",
      "Indexing and sitemap checks in Search Console",
      "Google Analytics 4 and conversion tracking checks",
      "Monthly report on traffic, speed and issues",
    ],
    tags: ["Sites that depend on search", "Lead generation", "Content sites"],
    image: "/images/services/maintenance/maintenance-seo.webp",
    imageAlt: "Website SEO and analytics health checks",
  },
  {
    id: "m-support",
    alt: true,
    rev: true,
    eyebrow: "Support",
    title: "Bug Fixes and Priority Support",
    desc: "When something breaks, you need someone who already knows your site. Maintenance clients get fast access to the team that maintains it.",
    bullets: [
      "Fast fixes for errors, layout bugs and failed plugins",
      "Help with hosting, domain and email issues",
      "Direct line by email, phone or WhatsApp",
      "Small improvements as your needs change",
    ],
    tags: ["Sites without in-house developers", "Inherited websites", "Stores"],
    image: "/images/services/maintenance/maintenance-support.webp",
    imageAlt: "Website bug fixes and priority support",
  },
];

const platformCards = [
  {
    title: "WordPress maintenance",
    desc: "Updates, security, backups and speed for WordPress sites and themes.",
    icon: <Globe className="w-5 h-5 text-primary" />,
  },
  {
    title: "WooCommerce maintenance",
    desc: "Extra care for orders, payments, stock and checkout reliability.",
    icon: <ShoppingCart className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Custom website maintenance",
    desc: "Next.js, React and Node.js sites: dependency updates, deployments, monitoring and fixes.",
    icon: <Code2 className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Websites built by others",
    desc: "We take over sites built elsewhere after a safe audit, with no rebuild required.",
    icon: <FolderSync className="w-5 h-5 text-amber-500" />,
  },
];

const processSteps = [
  {
    num: "01",
    title: "Health check",
    desc: "We audit updates, security, speed, backups and SEO.",
  },
  {
    num: "02",
    title: "Fix the basics",
    desc: "One-time cleanup of urgent issues and outdated software.",
  },
  {
    num: "03",
    title: "Set up protection",
    desc: "Backups, monitoring, firewall and scheduled updates go live.",
  },
  {
    num: "04",
    title: "Maintain monthly",
    desc: "Routine updates, checks and content changes on a schedule.",
  },
  {
    num: "05",
    title: "Report",
    desc: "A clear monthly summary of what was done and what is next.",
  },
];

const planTiers = [
  {
    title: "Essential",
    desc: "For small, stable sites.",
    icon: <Shield className="w-6 h-6 text-[#3FC7B0]" />,
    featured: false,
    items: [
      "Updates and backups",
      "Security scanning",
      "Uptime monitoring",
      "Monthly report",
    ],
  },
  {
    title: "Growth",
    desc: "For business sites that change often.",
    icon: <Rocket className="w-6 h-6 text-primary" />,
    featured: true,
    items: [
      "Everything in Essential",
      "Speed optimization",
      "Content and small changes",
      "SEO and analytics checks",
    ],
  },
  {
    title: "Priority",
    desc: "For stores and high-traffic sites.",
    icon: <Award className="w-6 h-6 text-indigo-500" />,
    featured: false,
    items: [
      "Everything in Growth",
      "Priority support",
      "Checkout and form monitoring",
      "Development hours included",
    ],
  },
];

const whyUsCards = [
  {
    title: "We built and secure websites",
    desc: "Design, development, SEO and security under one roof, so issues get solved, not passed around.",
    icon: <Wrench className="w-5 h-5 text-primary" />,
  },
  {
    title: "Honest, plain reporting",
    desc: "You always know what was done and why.",
    icon: <FileText className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "No lock-in",
    desc: "Month-to-month plans and full ownership of your site, content and accounts.",
    icon: <Unlock className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Fixed monthly cost",
    desc: "Predictable pricing instead of surprise emergency bills.",
    icon: <DollarSign className="w-5 h-5 text-emerald-500" />,
  },
];

const caseStudies = [
  {
    image: "/images/services/maintenance/maintenance-case-1.webp",
    alt: "Website speed improvement after maintenance",
    title: "Plugin-heavy store",
    desc: "Rebuilt on a lean theme and maintained monthly. Pages are 62% faster.",
  },
  {
    image: "/images/services/maintenance/maintenance-case-2.webp",
    alt: "Website security and uptime report",
    title: "Maintained sites",
    desc: "99.9% uptime across sites on our maintenance plans.",
  },
  {
    image: "/images/services/maintenance/maintenance-case-3.webp",
    alt: "WooCommerce store maintenance results",
    title: "Recovered business site",
    desc: "Infected site cleaned, then moved to monthly protection with no repeat infection.",
  },
];

const pricingFactors = [
  {
    title: "Platform and size",
    desc: "Number of pages, plugins and integrations.",
    icon: <Layers className="w-5 h-5 text-primary" />,
  },
  {
    title: "E-commerce",
    desc: "Stores need monitoring for orders and payments.",
    icon: <ShoppingCart className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Content changes",
    desc: "How often you need updates made for you.",
    icon: <PenTool className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Condition of the site",
    desc: "Neglected sites may need a one-time cleanup first.",
    icon: <AlertCircle className="w-5 h-5 text-amber-500" />,
  },
];

const faqs = [
  {
    q: "What are website maintenance services?",
    a: "Website maintenance services keep your site updated, secure, backed up, fast and online. They typically include software updates, security monitoring, backups, speed tuning, uptime monitoring, content changes and support.",
  },
  {
    q: "Why is website maintenance important?",
    a: "Outdated software, weak security and slow pages lead to hacks, lost rankings and lost customers. Regular maintenance prevents these problems and costs far less than emergency repairs.",
  },
  {
    q: "How much does website maintenance cost?",
    a: "It depends on the platform, size, e-commerce needs and how much content support you want. We quote a fixed monthly price after a free health check.",
  },
  {
    q: "What does a website maintenance service include?",
    a: "Our service includes updates, security, backups, speed optimization, uptime monitoring, SEO and analytics checks, content changes and bug-fix support, depending on your plan.",
  },
  {
    q: "Do you maintain websites you did not build?",
    a: "Yes. We audit the site first, fix urgent issues, then maintain it, with no rebuild needed.",
  },
  {
    q: "Can you maintain WordPress and custom websites?",
    a: "Yes. We maintain WordPress, WooCommerce and custom React, Next.js and Node.js websites.",
  },
  {
    q: "Is there a contract?",
    a: "No lock-in. Plans are month-to-month, and you keep ownership of your website, content and accounts.",
  },
  {
    q: "What if my site is already hacked or broken?",
    a: "We clean and repair it first as a one-time job, then move it onto a maintenance plan to prevent a repeat.",
  },
];

export default function WebsiteMaintenanceServicePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [siteType, setSiteType] = useState(siteTypeOptions[0]);
  const [need, setNeed] = useState(needOptions[0]);
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<{
    type: "error" | "success";
    name?: string;
    waHref?: string;
    message?: string;
  } | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const handleCheckupSubmit = () => {
    const n = fullName.trim();
    const e = email.trim();
    const u = websiteUrl.trim();
    const p = phone.trim();
    const m = details.trim();

    if (!n || !/^\S+@\S+\.\S+$/.test(e) || !u) {
      setStatus({
        type: "error",
        message: "Please enter your name, a valid email and your website URL.",
      });
      return;
    }

    const body = `Name: ${n}\nEmail: ${e}\nPhone: ${p}\nWebsite: ${u}\nType: ${siteType}\nNeed: ${need}\nDetails: ${m}`;
    const safeName = n.replace(/[<>&]/g, "");
    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `Website maintenance request\n${body}`
    )}`;

    setStatus({
      type: "success",
      name: safeName,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Website Health Check Request"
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
                <span>Service · Website Maintenance</span>
              </div>

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-saira font-bold text-white leading-[1.14] tracking-tight mb-5">
                Website Maintenance Services That Keep Your Site Fast, Secure and Online
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Our website maintenance service handles updates, security, backups, speed and monitoring every month, so your website never falls behind. Month-to-month, no lock-in.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#checkup"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Website Health Check</span>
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
                <a
                  href="tel:+8801716878931"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 hover:border-white/50 text-white transition-all"
                >
                  <Phone className="w-4 h-4 text-primary" />
                  <span>Call Now</span>
                </a>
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
                    src="/images/services/maintenance/hero-website-maintenance.webp"
                    width={840}
                    height={640}
                    alt="Website maintenance services team monitoring site health"
                    priority
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>

          {/* 6 Stats Row with Animated Counters */}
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

      {/* ================= SECTION 1: FREE WEBSITE HEALTH CHECK ================= */}
      <section
        id="checkup"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative scroll-mt-24"
      >
        <div id="estimate" className="scroll-mt-24" />
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Website Health Check
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                Get a Free Website Health Check and Maintenance Quote
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Not sure if your site is updated, backed up and secure? Tell us your website address. We will review it and send a clear report with what needs attention and a fixed monthly quote.
              </p>

              <ul className="space-y-3.5 mb-6">
                {checkupChecklist.map((item) => (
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

            {/* Interactive Health Check Request Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-amber-500 to-[#3FC7B0]" />
                <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-5">
                  Request your health check
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wm-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="wm-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wm-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="wm-email"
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
                        htmlFor="wm-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="wm-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wm-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Website URL *
                      </label>
                      <input
                        id="wm-url"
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
                      htmlFor="wm-type"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What kind of website is it?
                    </label>
                    <select
                      id="wm-type"
                      value={siteType}
                      onChange={(e) => setSiteType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {siteTypeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="wm-need"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you need most?
                    </label>
                    <select
                      id="wm-need"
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
                      htmlFor="wm-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Anything we should know?
                    </label>
                    <textarea
                      id="wm-details"
                      rows={3}
                      placeholder="Slow site, errors, outdated plugins, who built it..."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-y"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckupSubmit}
                    className="w-full py-3.5 px-6 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Get My Free Health Check</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500">
                    Never send passwords in this form. We arrange secure access later.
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
              Website Maintenance Services That Keep Your Site Fast, Secure and Online
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                A website is not finished at launch. Software ages, plugins get vulnerabilities, backups fail quietly and pages slow down. Left alone, a site slowly becomes slower, less secure and harder to rank.
              </p>
              <p>
                Our website maintenance services handle the routine work that protects your investment: updates, security, backups, speed, monitoring and content changes. One predictable monthly website maintenance service replaces emergency repairs and surprise bills.
              </p>
              <p>
                Because we design, develop and secure websites, we fix problems properly instead of just patching them.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/maintenance/website-maintenance-overview.webp"
                    width={600}
                    height={480}
                    alt="Website maintenance services dashboard with updates and backups"
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 3: WHY MAINTENANCE ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Maintenance
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Website Maintenance Matters
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {whyMaintenanceCards.map((card) => (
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

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Not sure what shape your site is in?
              </h3>
              <p className="text-sm text-slate-300">
                Get a free health check and a clear report.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#checkup"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Website Health Check</span>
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

      {/* ================= SECTION 4: OUR SERVICES (JUMP CARDS) ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Services
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              What Our Website Maintenance Service Includes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {includedServices.map((svc) => (
              <a
                key={svc.href}
                href={svc.href}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-primary group-hover:gap-2.5 transition-all">
                  Learn more →
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= SECTIONS 5-12: 8 ALTERNATING DETAIL BLOCKS ================= */}
      {detailSections.map((sec) => (
        <section
          key={sec.id}
          id={sec.id}
          className={`py-14 sm:py-16 lg:py-20 border-b border-slate-100 scroll-mt-24 ${
            sec.alt
              ? "bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80"
              : "bg-white"
          }`}
        >
          <Container>
            <div className="mb-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                {sec.eyebrow}
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
                {sec.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div
                className={`lg:col-span-7 ${
                  sec.rev ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-5">
                  {sec.desc}
                </p>

                <ul className="space-y-3 mb-6">
                  {sec.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                    >
                      <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-sm font-saira font-bold text-slate-900 mb-2">
                  <b>Best for:</b>
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {sec.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200/80 text-xs sm:text-sm font-semibold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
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
                  sec.rev ? "lg:order-1" : "lg:order-2"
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

      {/* ================= SECTION 13: WEBSITE TYPES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Website Types
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Website Maintenance for Every Platform
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {platformCards.map((card) => (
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

      {/* ================= SECTION 14: OUR PROCESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              How Our Website Maintenance Process Works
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
                Ready to hand off your website care?
              </h3>
              <p className="text-sm text-slate-300">
                Get a free health check and a fixed monthly quote.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#checkup"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Website Health Check</span>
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

      {/* ================= SECTION 15: PLANS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Plans
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Choose the Maintenance Plan That Fits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {planTiers.map((plan) => (
              <div
                key={plan.title}
                className={`group p-6 sm:p-8 rounded-3xl bg-white border transition-all duration-300 relative overflow-hidden hover:shadow-xl hover:-translate-y-1 ${
                  plan.featured
                    ? "border-primary/50 shadow-md shadow-primary/5"
                    : "border-slate-200/80 shadow-xs hover:border-primary/40"
                }`}
              >
                {plan.featured && (
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-orange-500 to-amber-500" />
                )}
                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                  {plan.icon}
                </div>
                <h3 className="text-xl font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-1.5">
                  {plan.title}
                </h3>
                <p className="text-sm text-slate-600 mb-5">{plan.desc}</p>
                <ul className="space-y-3 pt-4 border-t border-slate-100">
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-slate-600 text-sm sm:text-base leading-relaxed max-w-4xl">
            Every plan is month-to-month with no lock-in. We confirm exact inclusions and pricing after your free health check.
          </p>
        </Container>
      </section>

      {/* ================= SECTION 16: WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software for Website Maintenance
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

      {/* ================= SECTION 17: RESULTS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Results
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Recent Maintenance Results
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((item) => (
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
                Want your site looked after properly?
              </h3>
              <p className="text-sm text-slate-300">
                Tell us about your website and get a free health check.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#checkup"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Website Health Check</span>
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

      {/* ================= SECTION 18: PRICING ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              What Affects the Cost of Website Maintenance Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Maintenance is quoted per site after the health check. The main factors:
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
        </Container>
      </section>

      {/* ================= SECTION 19: FAQ ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              FAQ
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Website Maintenance Services FAQs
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

      {/* ================= SECTION 20: FINAL CTA ================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white relative overflow-hidden">
        <div className="hidden md:block absolute top-[-20%] right-[10%] w-[420px] h-[420px] rounded-full bg-primary/20 blur-[110px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-[-20%] left-[10%] w-[380px] h-[380px] rounded-full bg-[#3FC7B0]/15 blur-[110px] pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-saira font-bold text-white leading-[1.18] tracking-tight mb-4">
            Ready for Website Maintenance You Can Rely On?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free website health check. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#checkup"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Website Health Check</span>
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
            hello@believerssoftware.com · +880 1716 878931 · House No 1787, Merul Badda, Dhaka 1212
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
