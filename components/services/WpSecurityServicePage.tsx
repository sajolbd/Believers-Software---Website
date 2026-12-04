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
  ShieldAlert,
  ShieldCheck,
  Lock,
  ExternalLink,
  AlertTriangle,
  SearchX,
  UserX,
  Gauge,
  KeyRound,
  Flame,
  RefreshCw,
  FileLock2,
  ScanSearch,
  HardDrive,
  GlobeLock,
  Users,
  Activity,
  FileText,
  Wrench,
  Code2,
  TrendingUp,
  Unlock,
  Layers,
  ShoppingCart,
  Shield,
  Zap,
  Repeat,
} from "lucide-react";

const heroChips = [
  "Malware removal",
  "Hardening",
  "Monitoring",
  "Backups",
  "Blacklist recovery",
];

const heroStats = [
  { value: "Free", label: "Security scan" },
  { value: "99.9%", label: "Uptime on maintained sites" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "100%", label: "Ownership of your site" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Full cleanup, not a quick patch",
  "Root cause found and closed",
  "Backups before we touch anything",
  "Month-to-month, no lock-in",
];

const heroSteps = [
  {
    title: "1. Free scan",
    desc: "We check your site for malware and weak points.",
  },
  {
    title: "2. Fixed quote",
    desc: "Clear scope and price before work starts.",
  },
  {
    title: "3. Clean, harden, monitor",
    desc: "Site restored and protected going forward.",
  },
];

const scanChecklist = [
  {
    label: "Malware check:",
    text: "infected files, backdoors, injected code and spam pages",
  },
  {
    label: "Vulnerability review:",
    text: "outdated core, themes and plugins",
  },
  {
    label: "Access review:",
    text: "admin users, passwords and file permissions",
  },
  {
    label: "Blacklist and SEO check:",
    text: "Google and browser warnings, spam in search results",
  },
  {
    label: "Clear next steps:",
    text: "a cleanup and protection plan with a fixed quote",
  },
];

const scanIssueOptions = [
  "My site is hacked – urgent",
  "Google or browser shows a warning",
  "Spam pages or redirects",
  "I want a security check",
  "Ongoing security and maintenance",
];

const hackSigns = [
  {
    title: "Redirects",
    desc: "Visitors sent to unfamiliar or spammy websites, often only from mobile or search.",
    icon: <ExternalLink className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "Warnings",
    desc: "Google Safe Browsing, browser or host warnings about malware or deceptive content.",
    icon: <AlertTriangle className="w-5 h-5 text-primary" />,
  },
  {
    title: "Spam in search",
    desc: "Strange pages or Japanese, pharma or casino keywords appearing under your domain.",
    icon: <SearchX className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Unknown admins",
    desc: "Admin users, plugins or files you did not create.",
    icon: <UserX className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "Sudden slowness",
    desc: "Unexplained traffic spikes, slow loading or host suspension notices.",
    icon: <Gauge className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Locked out",
    desc: "Your login stops working or your admin email was changed.",
    icon: <KeyRound className="w-5 h-5 text-primary" />,
  },
];

const removalSteps = [
  {
    num: "01",
    title: "Assess & backup",
    desc: "We scan the site, record the damage and take a backup before touching anything.",
  },
  {
    num: "02",
    title: "Clean",
    desc: "Remove infected files, backdoors, malicious code, rogue admin users and database spam.",
  },
  {
    num: "03",
    title: "Find the entry point",
    desc: "Identify the vulnerable plugin, theme or password that let attackers in.",
  },
  {
    num: "04",
    title: "Harden",
    desc: "Update, replace weak components, reset credentials and lock down files.",
  },
  {
    num: "05",
    title: "Recover reputation",
    desc: "Request blacklist and warning reviews and clean spam from search results.",
  },
  {
    num: "06",
    title: "Monitor",
    desc: "Watch for re-infection and report what was found and fixed.",
  },
];

const protectionCards = [
  {
    title: "Firewall and bot protection",
    desc: "Block malicious traffic and brute-force attempts before they reach WordPress.",
    icon: <Flame className="w-5 h-5 text-primary" />,
  },
  {
    title: "Login security",
    desc: "Two-factor authentication, limited login attempts and strong password policy.",
    icon: <Lock className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Updates",
    desc: "Core, theme and plugin updates tested and applied on a schedule.",
    icon: <RefreshCw className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "File and permission hardening",
    desc: "Correct permissions, disabled file editing and protected configuration files.",
    icon: <FileLock2 className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Malware scanning",
    desc: "Regular scans that catch changed files and suspicious code early.",
    icon: <ScanSearch className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "Backups",
    desc: "Automatic off-site backups so you can restore quickly if something goes wrong.",
    icon: <HardDrive className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "SSL and headers",
    desc: "HTTPS everywhere and security headers configured correctly.",
    icon: <GlobeLock className="w-5 h-5 text-blue-500" />,
  },
  {
    title: "User and plugin audit",
    desc: "Remove unused plugins and admin accounts that widen your attack surface.",
    icon: <Users className="w-5 h-5 text-purple-500" />,
  },
];

const infectionCauses = [
  {
    bold: "Outdated plugins and themes",
    rest: "with known vulnerabilities",
  },
  {
    bold: "Nulled or pirated themes and plugins",
    rest: "that ship with hidden backdoors",
  },
  {
    bold: "Weak or reused passwords",
    rest: "and no two-factor authentication",
  },
  {
    bold: "Cheap or poorly configured hosting",
    rest: "where one infected site spreads to another",
  },
  {
    bold: "Unused admin accounts",
    rest: "and plugins nobody maintains",
  },
  {
    bold: "No backups",
    rest: ", so recovery is slow and incomplete",
    noSpace: true,
  },
];

const preventionCards = [
  {
    title: "Weekly updates",
    desc: "Core, plugins and themes updated after compatibility checks.",
    icon: <RefreshCw className="w-5 h-5 text-primary" />,
  },
  {
    title: "Uptime and malware monitoring",
    desc: "Alerts if your site goes down or changes unexpectedly.",
    icon: <Activity className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Backups and restore",
    desc: "Regular backups with tested restores.",
    icon: <HardDrive className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Monthly report",
    desc: "What was updated, blocked and fixed.",
    icon: <FileText className="w-5 h-5 text-amber-500" />,
  },
];

const whyUsCards = [
  {
    title: "We fix the cause",
    desc: "Cleanup plus root-cause analysis and hardening, so the same hole is not reopened.",
    icon: <Wrench className="w-5 h-5 text-primary" />,
  },
  {
    title: "WordPress specialists",
    desc: "We design, build and maintain WordPress sites daily, so we know where they break.",
    icon: <Code2 className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "SEO recovery included",
    desc: "As a digital growth agency we also help clear spam from search results and recover rankings.",
    icon: <TrendingUp className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "No lock-in",
    desc: "Month-to-month maintenance and full ownership of your site and access.",
    icon: <Unlock className="w-5 h-5 text-amber-500" />,
  },
];

const caseStudies = [
  {
    image: "/images/services/security/security-case-1.webp",
    alt: "Hacked WordPress site cleaned of malware",
    title: "Redirect malware cleaned",
    desc: "Infected site cleaned, vulnerable plugin replaced and site restored to normal traffic.",
  },
  {
    image: "/images/services/security/security-case-2.webp",
    alt: "WordPress site removed from Google blacklist",
    title: "Blacklist removal",
    desc: "Warning cleared after cleanup and review request, with spam pages removed from search.",
  },
  {
    image: "/images/services/security/security-case-3.webp",
    alt: "WordPress site hardened and monitored",
    title: "Hardened and monitored",
    desc: "Site moved to scheduled updates, firewall and off-site backups.",
  },
];

const pricingFactors = [
  {
    title: "Level of infection",
    desc: "Single redirect versus a site with multiple backdoors and database spam.",
    icon: <ShieldAlert className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "Site size",
    desc: "Number of files, pages, users and plugins.",
    icon: <Layers className="w-5 h-5 text-primary" />,
  },
  {
    title: "E-commerce",
    desc: "Stores need extra care for orders, payments and customer data.",
    icon: <ShoppingCart className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Ongoing protection",
    desc: "One-time cleanup or monthly security and maintenance.",
    icon: <Shield className="w-5 h-5 text-indigo-500" />,
  },
];

const platformTags = [
  "Business websites",
  "WooCommerce stores",
  "Membership sites",
  "Blogs and news",
  "Booking sites",
  "Multisite networks",
  "Agency-built sites",
];

const toolTags = [
  "Firewall plugins",
  "Malware scanning",
  "Cloudflare",
  "Two-factor authentication",
  "Off-site backups",
  "Google Search Console",
];

const engagementModels = [
  {
    title: "Emergency Cleanup",
    desc: "Fast malware removal, root-cause fix and a report. Best if your site is hacked now.",
    icon: <Zap className="w-6 h-6 text-rose-500" />,
    featured: false,
  },
  {
    title: "Security Hardening",
    desc: "One-time protection setup for a clean site: firewall, login security, backups and updates.",
    icon: <ShieldCheck className="w-6 h-6 text-primary" />,
    featured: true,
  },
  {
    title: "Monthly Security & Maintenance",
    desc: "Ongoing updates, monitoring and backups. Month-to-month.",
    icon: <Repeat className="w-6 h-6 text-[#3FC7B0]" />,
    featured: false,
  },
];

const faqs = [
  {
    q: "What is a WordPress security service?",
    a: "A WordPress security service protects your site from attacks through hardening, firewall and login protection, updates, malware scanning and backups. It also covers cleanup if your site is already hacked.",
  },
  {
    q: "What is WordPress malware removal?",
    a: "WordPress malware removal is the process of finding and deleting infected files, backdoors, malicious code and spam from your site, then fixing the weakness that let attackers in.",
  },
  {
    q: "How do I know if my WordPress site is hacked?",
    a: "Common signs include redirects to other sites, Google or browser warnings, spam pages in search results, unknown admin users, sudden slowness and being locked out of your login.",
  },
  {
    q: "How long does malware removal take?",
    a: "It depends on how deep the infection goes. We confirm scope and timing after the free scan.",
  },
  {
    q: "Will you remove my site from Google blacklist?",
    a: "Yes. After cleanup we request a review from the relevant warning services and help clear spam pages from search results. Review timing is up to the provider.",
  },
  {
    q: "Can you guarantee my site will not be hacked again?",
    a: "No honest provider can promise that. We fix the cause, harden the site and monitor it, which greatly lowers the risk.",
  },
  {
    q: "Do I need ongoing security after cleanup?",
    a: "We recommend it. Most reinfections come from outdated plugins and weak access, which ongoing maintenance prevents.",
  },
  {
    q: "Do you also work on WooCommerce stores?",
    a: "Yes. We clean and protect WooCommerce stores with extra care for orders and customer data.",
  },
];

export default function WpSecurityServicePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [issue, setIssue] = useState(scanIssueOptions[0]);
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

  const handleScanSubmit = () => {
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

    const body = `Name: ${n}\nEmail: ${e}\nPhone: ${p}\nWebsite: ${u}\nIssue: ${issue}\nDetails: ${m}`;
    const safeName = n.replace(/[<>&]/g, "");
    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `WordPress security request\n${body}`
    )}`;

    setStatus({
      type: "success",
      name: safeName,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "WordPress Security Scan Request"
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
                <span>Service · WordPress Security &amp; Malware Removal</span>
              </div>

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-saira font-bold text-white leading-[1.14] tracking-tight mb-5">
                WordPress Security Service and Malware Removal for Hacked and At-Risk Sites
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Our WordPress security service and WordPress malware removal clean your site fully, close the way in and keep attackers out. No lock-in, and you keep full control of your site.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#scan"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>My Site Is Hacked – Get Help</span>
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
                    src="/images/services/security/hero-wordpress-security.webp"
                    width={840}
                    height={640}
                    alt="WordPress security service and malware removal team"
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

      {/* ================= SECTION 1: FREE SECURITY SCAN ================= */}
      <section
        id="scan"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative scroll-mt-24"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Security Scan
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                Get a Free WordPress Security Scan or Malware Removal Quote
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Think your site is hacked, or want to know if it is safe? Tell us about it. Our team will review your site and tell you exactly what we find and what to do next.
              </p>

              <ul className="space-y-3.5 mb-6">
                {scanChecklist.map((item) => (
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
                Free, no obligation. For a hacked site, mark it urgent and message us on WhatsApp too.
              </p>
            </div>

            {/* Interactive Security Scan Request Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-rose-500 to-[#3FC7B0]" />
                <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-5">
                  Request your security scan
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wp-sec-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="wp-sec-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wp-sec-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="wp-sec-email"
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
                        htmlFor="wp-sec-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="wp-sec-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wp-sec-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Website URL *
                      </label>
                      <input
                        id="wp-sec-url"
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
                      htmlFor="wp-sec-issue"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What is happening?
                    </label>
                    <select
                      id="wp-sec-issue"
                      value={issue}
                      onChange={(e) => setIssue(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {scanIssueOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="wp-sec-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What have you noticed?
                    </label>
                    <textarea
                      id="wp-sec-details"
                      rows={3}
                      placeholder="Redirects, unknown admin users, slow site, warnings..."
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-y"
                    />
                  </div>

                  <p className="text-xs text-slate-500">
                    Never send passwords in this form. We will arrange secure access later.
                  </p>

                  <button
                    type="button"
                    onClick={handleScanSubmit}
                    className="w-full py-3.5 px-6 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Get My Free Security Scan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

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
              WordPress Security Service and Malware Removal in One Team
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                WordPress runs a huge share of the web, which makes it a constant target. Most attacks are automated and aim at outdated plugins, weak logins and unprotected files, so even small sites get hit.
              </p>
              <p>
                Our WordPress security service does two jobs. If your site is already infected, our WordPress malware removal cleans it fully and closes the way in. If it is clean, we harden it and monitor it so it stays that way.
              </p>
              <p>
                Because we also design, build and maintain WordPress sites, we fix the cause, not just the symptom.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/security/wordpress-security-overview.webp"
                    width={600}
                    height={480}
                    alt="WordPress security service dashboard and malware scan"
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 3: SIGNS OF A HACK ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Signs of a Hack
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              How to Tell If Your WordPress Site Is Hacked
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Many infections are invisible to the owner. Watch for these warning signs:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {hackSigns.map((sign) => (
              <div
                key={sign.title}
                className="group p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-rose-400/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-rose-500/10 group-hover:border-rose-500/30 transition-colors">
                  {sign.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {sign.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{sign.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Seeing any of these signs?
              </h3>
              <p className="text-sm text-slate-300">
                Get a free scan and find out what is really going on.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#scan"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>My Site Is Hacked – Get Help</span>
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

      {/* ================= SECTION 4: MALWARE REMOVAL PROCESS ================= */}
      <section
        id="malware"
        className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Malware Removal
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our WordPress Malware Removal Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {removalSteps.map((step) => (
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
        </Container>
      </section>

      {/* ================= SECTION 5: SECURITY SERVICE ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Security Service
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              Our WordPress Security Service: What We Protect
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Cleaning a hacked site without hardening it just invites a repeat. Our security service closes the common gaps.
            </p>
          </div>

          <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-xl shadow-slate-200/50 p-2 mb-8">
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/images/services/security/wordpress-hardening.webp"
                width={1200}
                height={480}
                alt="WordPress security hardening firewall and login protection"
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
            </div>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {protectionCards.map((card) => (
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
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#3FC7B0]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Want your site protected before something happens?
              </h3>
              <p className="text-sm text-slate-300">
                Get a free scan and a protection plan.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#scan"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Security Scan</span>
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

      {/* ================= SECTION 6: WHY SITES GET HACKED ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Sites Get Hacked
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              The Most Common Ways WordPress Sites Get Infected
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Understanding the causes is the best prevention. In our experience, almost every infection traces back to one of these:
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {infectionCauses.map((item) => (
                <li
                  key={item.bold}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>
                    <b className="text-slate-900 font-bold">{item.bold}</b>
                    {item.noSpace ? item.rest : ` ${item.rest}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 7: PREVENTION PLAN ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Prevention Plan
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              Ongoing WordPress Security and Maintenance
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Security is not a one-time fix. Our maintenance plans keep your site updated, monitored and backed up, so small problems never become emergencies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {preventionCards.map((card) => (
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

      {/* ================= SECTION 8: WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software for WordPress Security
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

      {/* ================= SECTION 9: RESULTS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Results
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Recent Security and Recovery Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <figure className="overflow-hidden border-b border-slate-100 bg-slate-950">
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
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Need your site cleaned or protected?
              </h3>
              <p className="text-sm text-slate-300">
                Tell us what is happening and we will tell you what to do.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#scan"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>My Site Is Hacked – Get Help</span>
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

      {/* ================= SECTION 10: PRICING ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              What Affects WordPress Security and Malware Removal Cost
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              We quote after reviewing your site, so the price matches the real work:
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
            Cleanup scope varies, so we confirm a fixed quote after the free scan. We do not guarantee a site will never be attacked, but we reduce the risk and monitor for it.
          </p>
        </Container>
      </section>

      {/* ================= SECTION 11: PLATFORMS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Platforms
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              WordPress Sites We Secure
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {platformTags.map((tag) => (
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

      {/* ================= SECTION 12: ENGAGEMENT MODELS ================= */}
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

      {/* ================= SECTION 13: FAQ ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              FAQ
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              WordPress Security Service and Malware Removal FAQs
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

      {/* ================= SECTION 14: FINAL CTA ================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white relative overflow-hidden">
        <div className="hidden md:block absolute top-[-20%] right-[10%] w-[420px] h-[420px] rounded-full bg-primary/20 blur-[110px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-[-20%] left-[10%] w-[380px] h-[380px] rounded-full bg-[#3FC7B0]/15 blur-[110px] pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-saira font-bold text-white leading-[1.18] tracking-tight mb-4">
            Need WordPress Malware Removal or a Security Service You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free security scan. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#scan"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Security Scan</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://wa.me/8801716878931"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#25d366]" />
              <span>WhatsApp Urgent Help</span>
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
