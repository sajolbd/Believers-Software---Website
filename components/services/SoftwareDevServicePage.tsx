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
  Sparkles,
  MessageCircle,
  Phone,
  Plus,
  Minus,
  Terminal,
  Globe,
  Rocket,
  Building2,
  Plug,
  RefreshCw,
  Palette,
  Wrench,
  Code2,
  Layers,
  GitBranch,
  Cpu,
  Smartphone,
  TrendingUp,
  FileCode2,
  TestTube2,
  ShieldCheck,
  Gauge,
  FileText,
  HardDrive,
  Users,
  KeyRound,
  MessageSquare,
  CalendarCheck,
  Sliders,
  Blocks,
  Repeat,
} from "lucide-react";

const heroChips = ["React", "Next.js", "Node.js", "APIs", "Figma"];

const heroStats = [
  { value: "100%", label: "Source code ownership" },
  { value: "95+", label: "Core Web Vitals" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "99.9%", label: "Uptime on maintained sites" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free estimate, no obligation",
  "Fixed scope, price and date",
  "Your idea stays confidential",
  "Month-to-month support",
];

const heroSteps = [
  {
    title: "1. Share your idea",
    desc: "Tell us the problem and who it is for.",
  },
  {
    title: "2. Get a clear plan",
    desc: "Approach, estimate and timeline in 1 day.",
  },
  {
    title: "3. Design, build, launch",
    desc: "Reviewed with you at every stage.",
  },
];

const estimateChecklist = [
  {
    label: "Scope review:",
    text: "what to build first and what can wait",
  },
  {
    label: "Recommended approach:",
    text: "custom build, existing platform or a mix",
  },
  {
    label: "Technology advice:",
    text: "a stack that fits your goals and team",
  },
  {
    label: "Timeline and budget range:",
    text: "realistic, with milestones",
  },
  {
    label: "Next steps:",
    text: "a short discovery phase or straight into design",
  },
];

const projectTypeOptions = [
  "Custom web application",
  "SaaS product / MVP",
  "Business software (CRM, ERP, portal)",
  "API or system integration",
  "Modernize existing software",
  "Not sure yet",
];

const budgetOptions = [
  "Not sure yet",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
];

const softwareServices = [
  {
    title: "Custom software development",
    desc: "Tailor-made systems built around your workflow, not the other way round.",
    icon: <Terminal className="w-5 h-5 text-primary" />,
  },
  {
    title: "Web application development",
    desc: "Fast, secure React and Next.js applications that run in any browser.",
    icon: <Globe className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "SaaS and MVP development",
    desc: "Launch a focused first version quickly, then grow it with real user feedback.",
    icon: <Rocket className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Business software",
    desc: "CRMs, portals, dashboards, booking and internal tools that replace spreadsheets.",
    icon: <Building2 className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "API and integrations",
    desc: "Connect your tools, payments, CRM and third-party services with clean REST APIs.",
    icon: <Plug className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Legacy modernization",
    desc: "Rebuild or upgrade slow, outdated systems without losing your data.",
    icon: <RefreshCw className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "UI/UX design",
    desc: "Interfaces designed in Figma and tested before development starts.",
    icon: <Palette className="w-5 h-5 text-blue-500" />,
  },
  {
    title: "Maintenance and support",
    desc: "Updates, monitoring, security and new features after launch.",
    icon: <Wrench className="w-5 h-5 text-purple-500" />,
  },
];

const whyCustomCards = [
  {
    title: "Choose custom when…",
    desc: "Your workflow is unique, you need integrations that off-the-shelf tools cannot do, or the software is itself your product.",
    icon: <Code2 className="w-5 h-5 text-primary" />,
  },
  {
    title: "Choose an existing platform when…",
    desc: "A standard tool already covers 90% of what you need and your budget or timeline is tight.",
    icon: <Layers className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Often the best answer is a mix",
    desc: "Use proven tools where they fit and build custom only where it creates an advantage.",
    icon: <GitBranch className="w-5 h-5 text-[#3FC7B0]" />,
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Goals, users, workflows and constraints. We define what to build first.",
  },
  {
    num: "02",
    title: "Design",
    desc: "User flows, wireframes and UI reviewed with you before code is written.",
  },
  {
    num: "03",
    title: "Development",
    desc: "Built in short iterations with working software you can see and test.",
  },
  {
    num: "04",
    title: "Testing",
    desc: "Functional, device and security testing before every release.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "Deployment, data migration and handover with documentation.",
  },
  {
    num: "06",
    title: "Support and growth",
    desc: "Monitoring, fixes and new features as your needs change.",
  },
];

const webAppCards = [
  {
    title: "Modern front end",
    desc: "React and Next.js interfaces with fast loading and clean, accessible design.",
    icon: <Code2 className="w-5 h-5 text-primary" />,
  },
  {
    title: "Solid back end",
    desc: "Node.js services and APIs structured for security, speed and easy change.",
    icon: <Cpu className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Responsive by default",
    desc: "One codebase that works on desktop, tablet and mobile.",
    icon: <Smartphone className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Built to grow",
    desc: "Architecture planned so adding users and features does not mean a rebuild.",
    icon: <TrendingUp className="w-5 h-5 text-amber-500" />,
  },
];

const mvpChecklist = [
  {
    label: "Scope workshop:",
    text: "separate must-haves from nice-to-haves",
  },
  {
    label: "Prototype:",
    text: "clickable designs tested with real users before development",
  },
  {
    label: "MVP build:",
    text: "a focused first release in weeks, not months",
  },
  {
    label: "Feedback loop:",
    text: "measure real usage and prioritize the next features",
  },
  {
    label: "Scale-up:",
    text: "add accounts, billing, analytics and integrations as demand grows",
  },
];

const qualityCards = [
  {
    title: "Code quality",
    desc: "Readable, documented code reviewed before it ships, so any developer can continue it.",
    icon: <FileCode2 className="w-5 h-5 text-primary" />,
  },
  {
    title: "Testing",
    desc: "Automated and manual tests catch problems before your users do.",
    icon: <TestTube2 className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Security",
    desc: "Secure authentication, input validation, encryption in transit and safe handling of user data.",
    icon: <ShieldCheck className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Performance",
    desc: "Fast load times and efficient queries from day one.",
    icon: <Gauge className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Documentation",
    desc: "Clear handover notes and setup guides for your team.",
    icon: <FileText className="w-5 h-5 text-blue-500" />,
  },
  {
    title: "Backups and monitoring",
    desc: "Reliable deployment, backups and uptime monitoring after launch.",
    icon: <HardDrive className="w-5 h-5 text-emerald-500" />,
  },
];

const whyUsCards = [
  {
    title: "Design, build and growth in one team",
    desc: "We also handle UI/UX, websites, SEO and marketing, so your product launches with a plan to be found.",
    icon: <Users className="w-5 h-5 text-primary" />,
  },
  {
    title: "You own the code",
    desc: "100% ownership of source code, designs and data. No lock-in, no hostage situations.",
    icon: <KeyRound className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Clear communication",
    desc: "Regular demos, honest timelines and plain-language updates.",
    icon: <MessageSquare className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Fixed scope and price",
    desc: "You know the scope, cost and delivery date before you sign.",
    icon: <CalendarCheck className="w-5 h-5 text-amber-500" />,
  },
];

const caseStudies = [
  {
    image: "/images/services/software/software-case-1.webp",
    alt: "Custom SaaS dashboard built by a software development company",
    title: "SaaS dashboard",
    desc: "Slow legacy app rebuilt in React and Next.js. Load time now under 1.5 seconds.",
  },
  {
    image: "/images/services/software/software-case-2.webp",
    alt: "Web application built with React and Next.js",
    title: "E-commerce platform",
    desc: "Plugin-heavy store rebuilt on a lean architecture. Pages are 62% faster.",
  },
  {
    image: "/images/services/software/software-case-3.webp",
    alt: "Business software replacing spreadsheets",
    title: "Business portal",
    desc: "Manual spreadsheet process replaced with a secure web portal.",
  },
];

const pricingFactors = [
  {
    title: "Scope and features",
    desc: "The number of screens, user roles and features.",
    icon: <Sliders className="w-5 h-5 text-primary" />,
  },
  {
    title: "Integrations",
    desc: "Payments, third-party APIs and existing systems.",
    icon: <Plug className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Design complexity",
    desc: "Custom interfaces and interactions take more time.",
    icon: <Palette className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Platform needs",
    desc: "Web only, or additional platforms later.",
    icon: <Blocks className="w-5 h-5 text-amber-500" />,
  },
];

const industryTags = [
  "SaaS & Startups",
  "E-commerce & Retail",
  "Healthcare & Clinics",
  "Education",
  "Real Estate",
  "Logistics",
  "Professional Services",
  "Hospitality & Travel",
];

const techTags = [
  "React",
  "Next.js",
  "Node.js",
  "REST APIs",
  "Figma",
  "WordPress",
  "Cloud hosting",
];

const engagementModels = [
  {
    title: "Fixed-Scope Project",
    desc: "Defined scope, price and timeline. Best for clear requirements.",
    icon: <CalendarCheck className="w-6 h-6 text-primary" />,
    featured: false,
  },
  {
    title: "Phased Build",
    desc: "Start with discovery or an MVP, then add features in stages as you grow.",
    icon: <Rocket className="w-6 h-6 text-primary" />,
    featured: true,
  },
  {
    title: "Ongoing Support",
    desc: "Month-to-month maintenance, updates and new features after launch.",
    icon: <Repeat className="w-6 h-6 text-[#3FC7B0]" />,
    featured: false,
  },
];

const faqs = [
  {
    q: "What does a software development company do?",
    a: "A software development company designs, builds, tests, launches and maintains software, such as web applications, SaaS products, business systems and integrations, based on your requirements.",
  },
  {
    q: "What is custom software development?",
    a: "Custom software development means building software specifically for your business and workflows, rather than adapting a generic product.",
  },
  {
    q: "How much does software development cost?",
    a: "It depends on scope, features, integrations and design complexity. We quote after a short discovery, with a fixed scope and price.",
  },
  {
    q: "How long does it take to build software?",
    a: "Small tools and MVPs can take weeks, while larger systems take months. You get a clear timeline with milestones before work begins.",
  },
  {
    q: "Do I own the source code?",
    a: "Yes. You own the source code, designs and data. There is no lock-in.",
  },
  {
    q: "Can you improve or take over my existing software?",
    a: "Yes. We review existing code, then fix, extend or modernize it, or recommend a rebuild if that is cheaper long term.",
  },
  {
    q: "What technologies do you use?",
    a: "We commonly use React, Next.js and Node.js for web applications and WordPress for content-driven sites, and choose the stack that fits your project.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. We offer month-to-month maintenance, monitoring, updates and new features, with no lock-in.",
  },
];

export default function SoftwareDevServicePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");
  const [projectType, setProjectType] = useState(projectTypeOptions[0]);
  const [budget, setBudget] = useState(budgetOptions[0]);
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

  const handleEstimateSubmit = () => {
    const n = fullName.trim();
    const e = email.trim();
    const m = details.trim();
    const p = phone.trim();
    const u = companyUrl.trim();

    if (!n || !/^\S+@\S+\.\S+$/.test(e) || !m) {
      setStatus({
        type: "error",
        message:
          "Please enter your name, a valid email and a short project description.",
      });
      return;
    }

    const body = `Name: ${n}\nEmail: ${e}\nPhone: ${p}\nCompany/Website: ${u}\nProject type: ${projectType}\nBudget: ${budget}\nDetails: ${m}`;
    const safeName = n.replace(/[<>&]/g, "");
    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `Software project estimate\n${body}`
    )}`;

    setStatus({
      type: "success",
      name: safeName,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Software Project Estimate Request"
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
                <span>Service · Software Development</span>
              </div>

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-saira font-bold text-white leading-[1.14] tracking-tight mb-5">
                Software Development Company for Custom Web Apps, SaaS and Business Software
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is a software company that designs, builds and supports software around how your business really works. You own the code, with no lock-in.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#estimate"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Project Estimate</span>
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
                    src="/images/services/software/hero-software-development.webp"
                    width={840}
                    height={640}
                    alt="Software development company team building custom software"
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

      {/* ================= SECTION 1: FREE PROJECT ESTIMATE ================= */}
      <section
        id="estimate"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative scroll-mt-24"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Project Estimate
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                Tell Us About Your Software Project
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Share your idea, the problem you want to solve or the system you want to replace. Our software development company will review it and reply with questions, a recommended approach and a clear estimate.
              </p>

              <ul className="space-y-3.5 mb-6">
                {estimateChecklist.map((item) => (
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
                Free, no obligation, and we reply within 1 business day. Your idea stays confidential.
              </p>
            </div>

            {/* Interactive Estimate Request Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-orange-500 to-[#3FC7B0]" />
                <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-5">
                  Request your estimate
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="sw-est-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="sw-est-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sw-est-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="sw-est-email"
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
                        htmlFor="sw-est-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="sw-est-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="sw-est-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Company / website
                      </label>
                      <input
                        id="sw-est-url"
                        type="text"
                        placeholder="https://example.com"
                        value={companyUrl}
                        onChange={(e) => setCompanyUrl(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sw-est-type"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you want to build?
                    </label>
                    <select
                      id="sw-est-type"
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      {projectTypeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="sw-est-budget"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Budget range
                    </label>
                    <select
                      id="sw-est-budget"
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
                      htmlFor="sw-est-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Describe your project *
                    </label>
                    <textarea
                      id="sw-est-details"
                      rows={3}
                      placeholder="What problem does it solve? Who will use it?"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-y"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleEstimateSubmit}
                    className="w-full py-3.5 px-6 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Get My Free Estimate</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500">
                    Please do not include passwords or confidential keys.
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
              A Software Development Company That Builds What Your Business Actually Needs
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                Off-the-shelf tools work until your process stops fitting them. Then teams fall back on spreadsheets, manual work and workarounds that slow the business down. Custom software removes those limits.
              </p>
              <p>
                As a software company, Believers Software designs, builds and maintains web applications, SaaS products, business systems and integrations. Our software development service covers the full path from idea and design to launch and long-term support.
              </p>
              <p>
                Because we also build websites and run SEO and marketing, your software is designed to be found, used and grown, not just delivered.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/software/software-development-overview.webp"
                    width={600}
                    height={480}
                    alt="Software development company team building custom software"
                    loading="lazy"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 3: SERVICES ================= */}
      <section
        id="business"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Services
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Software Development Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {softwareServices.map((svc) => (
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

      {/* ================= SECTION 4: WHY CUSTOM ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Custom
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              When Custom Software Is the Right Choice
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Custom is not always the answer. We tell you honestly when an existing platform will do the job for less.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyCustomCards.map((card) => (
              <div
                key={card.title}
                className="group p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-200/50 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-center justify-center mb-4 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-lg font-saira font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= SECTION 5: OUR PROCESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              How Our Software Development Process Works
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

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Have a project in mind?
              </h3>
              <p className="text-sm text-slate-300">
                Get a free estimate and a clear recommendation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#estimate"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Project Estimate</span>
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

      {/* ================= SECTION 6: WEB APPLICATIONS ================= */}
      <section
        id="webapp"
        className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Web Applications
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              Web Application Development Built for Speed and Scale
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Most modern software lives in the browser. We build web applications that load fast, work on every device and can grow with your users.
            </p>
          </div>

          <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-xl shadow-slate-200/50 p-2 mb-8">
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/images/services/software/web-application-banner.webp"
                width={1200}
                height={480}
                alt="Custom web application development dashboard"
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
            </div>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {webAppCards.map((card) => (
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

      {/* ================= SECTION 7: SAAS & MVP ================= */}
      <section
        id="saas"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              SaaS &amp; MVP
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              From Idea to MVP: Launch Fast, Learn Early
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Many software projects fail by building too much before talking to users. We help you cut scope to the smallest version that proves the idea.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-[#FCFDFD] border border-slate-200/90 shadow-sm">
            <ul className="space-y-4">
              {mvpChecklist.map((item) => (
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
        </Container>
      </section>

      {/* ================= SECTION 8: QUALITY & SECURITY ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Quality &amp; Security
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Quality and Security Built Into Every Project
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {qualityCards.map((card) => (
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

      {/* ================= SECTION 9: WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software as Your Software Development Company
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

          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#3FC7B0]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1">
                Want a team you can trust with your software?
              </h3>
              <p className="text-sm text-slate-300">
                Tell us about your project and get a clear plan.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#estimate"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Project Estimate</span>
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

      {/* ================= SECTION 10: RESULTS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Results
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Recent Software and Web Projects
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
                    <AnimatedStatText text={item.desc} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================= SECTION 11: PRICING ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              What Affects the Cost of Software Development
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every project is different, so we quote after discovery. The main factors:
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
            You get a fixed scope, price and delivery date before work starts. Larger projects can be split into phases so you see value early.
          </p>
        </Container>
      </section>

      {/* ================= SECTION 12: INDUSTRIES & TECH ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Industries &amp; Tech
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Software for Businesses Like Yours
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
              {techTags.map((tag) => (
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

      {/* ================= SECTION 14: FAQ ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-white to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              FAQ
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Software Development FAQs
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
            Ready to Build With a Software Development Company You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free project estimate. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#estimate"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Project Estimate</span>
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
