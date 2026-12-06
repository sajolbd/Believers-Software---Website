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
  AppWindow,
  LayoutDashboard,
  Cloud,
  ShoppingCart,
  Plug,
  Smartphone,
  RefreshCw,
  LifeBuoy,
  Code2,
  Server,
  Palette,
  Database,
  HardDrive,
  BarChart3,
  FileCode2,
  CheckSquare,
  ShieldCheck,
  Zap,
  Search,
  BookOpen,
  Rocket,
  Lock,
  MessageSquare,
  Briefcase,
  Layers,
  Sliders,
  GitBranch,
  Headphones,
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
    label: "Architecture advice:",
    text: "a stack and structure suited to your goals",
  },
  {
    label: "Feature plan:",
    text: "user roles, workflows, integrations and admin tools",
  },
  {
    label: "Timeline and budget range:",
    text: "realistic, with clear milestones",
  },
  {
    label: "Next steps:",
    text: "a short discovery phase or straight into design",
  },
];

const projectTypeOptions = [
  "Custom web application",
  "Customer or partner portal",
  "SaaS platform or MVP",
  "Custom ecommerce platform",
  "Dashboard or internal tool",
  "API or integration",
  "Rebuild an existing website",
  "Not sure yet",
];

const budgetOptions = [
  "Not sure yet",
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
];

const comparisonRows = [
  {
    factor: "Features",
    template: "Limited to what exists",
    custom: "Exactly what your business needs",
  },
  {
    factor: "Performance",
    template: "Often heavy with unused code",
    custom: "Lean code, fast by design",
  },
  {
    factor: "Scalability",
    template: "Hits limits as you grow",
    custom: "Built to scale with users and data",
  },
  {
    factor: "Integrations",
    template: "Limited connectors",
    custom: "Any system through custom APIs",
  },
  {
    factor: "Security",
    template: "Shared vulnerabilities",
    custom: "Smaller attack surface, tailored controls",
  },
  {
    factor: "Ownership",
    template: "Tied to a vendor or platform",
    custom: "You own the code outright",
  },
];

const servicesOverview = [
  {
    href: "#c-webapp",
    title: "Custom web application development",
    desc: "Browser-based applications tailored to your workflow and users.",
    icon: <AppWindow className="w-5 h-5 text-primary" />,
  },
  {
    href: "#c-portal",
    title: "Portals and dashboards",
    desc: "Secure customer, partner and staff portals with live data.",
    icon: <LayoutDashboard className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    href: "#c-saas",
    title: "SaaS platform development",
    desc: "Multi-user, subscription-ready platforms built to scale.",
    icon: <Cloud className="w-5 h-5 text-indigo-500" />,
  },
  {
    href: "#c-ecom",
    title: "Custom ecommerce platforms",
    desc: "Online stores with unique pricing, catalogs and workflows.",
    icon: <ShoppingCart className="w-5 h-5 text-amber-500" />,
  },
  {
    href: "#c-api",
    title: "API development and integrations",
    desc: "Connect your systems, payments and third-party services.",
    icon: <Plug className="w-5 h-5 text-emerald-600" />,
  },
  {
    href: "#c-pwa",
    title: "Progressive web apps",
    desc: "Fast, installable web apps that feel like native apps.",
    icon: <Smartphone className="w-5 h-5 text-rose-500" />,
  },
  {
    href: "#c-rebuild",
    title: "Website rebuild and modernization",
    desc: "Replace slow, outdated sites with fast modern builds.",
    icon: <RefreshCw className="w-5 h-5 text-blue-500" />,
  },
  {
    href: "#c-support",
    title: "Maintenance and support",
    desc: "Updates, monitoring, security and new features after launch.",
    icon: <LifeBuoy className="w-5 h-5 text-primary" />,
  },
];

const detailedServiceSections = [
  {
    id: "c-webapp",
    altBg: false,
    reversed: false,
    eyebrow: "Web Applications",
    title: "Custom Web Application Development",
    desc: "A custom web application turns your unique process into software your team and customers can use from any browser, with nothing to install.",
    bullets: [
      "Role-based access for staff, partners and customers",
      "Workflow automation that removes manual steps",
      "Reporting and dashboards around your own KPIs",
      "Responsive interface for desktop, tablet and mobile",
    ],
    bestFor: ["Operations teams", "Service businesses", "Growing companies"],
    image:
      "/images/services/custom-web-development-services/custom-web-application.webp",
    imageAlt: "Custom web application development",
  },
  {
    id: "c-portal",
    altBg: true,
    reversed: true,
    eyebrow: "Portals & Dashboards",
    title: "Customer Portals and Dashboards With Live Data",
    desc: "Portals give customers and partners self-service access to orders, documents and account details, cutting support load and improving the experience.",
    bullets: [
      "Secure login with permission levels",
      "Live data from your existing systems",
      "Document, order and invoice access",
      "Admin panel for managing users and content",
    ],
    bestFor: [
      "B2B companies",
      "Membership organizations",
      "Logistics and services",
    ],
    image:
      "/images/services/custom-web-development-services/custom-portal-dashboard.webp",
    imageAlt: "Custom portal and dashboard development",
  },
  {
    id: "c-saas",
    altBg: false,
    reversed: false,
    eyebrow: "SaaS Platforms",
    title: "SaaS Platform Development From MVP to Scale",
    desc: "A SaaS product has to onboard users, handle subscriptions and grow without breaking. We help you launch a focused first version, then scale it with real feedback.",
    bullets: [
      "Scope workshop to define the smallest valuable first release",
      "User accounts, teams and subscription billing",
      "Analytics to guide the next features",
      "Architecture ready to handle growing load",
    ],
    bestFor: ["Startups", "New products", "Founders validating ideas"],
    image: "/images/services/custom-web-development-services/custom-saas-platform.webp",
    imageAlt: "SaaS platform development",
  },
  {
    id: "c-ecom",
    altBg: true,
    reversed: true,
    eyebrow: "Custom Ecommerce",
    title: "Custom Ecommerce Platform Development",
    desc: "When standard store platforms cannot handle your pricing, products or workflow, a custom storefront gives you complete control and top speed.",
    bullets: [
      "Next.js storefront with near-instant page loads",
      "Custom pricing, bundles and product options",
      "Admin tools built for how your team works",
      "Payment, shipping and inventory integrations",
    ],
    bestFor: ["Unique catalogs", "High-traffic stores", "B2B and wholesale"],
    image:
      "/images/services/custom-web-development-services/custom-ecommerce-platform.webp",
    imageAlt: "Custom ecommerce platform development",
  },
  {
    id: "c-api",
    altBg: false,
    reversed: false,
    eyebrow: "APIs & Integrations",
    title: "API Development and System Integration",
    desc: "Disconnected tools mean duplicate data entry and missed information. We connect your systems so data flows automatically and stays accurate.",
    bullets: [
      "REST API design, build and documentation",
      "Payment gateway and accounting integrations",
      "CRM, email and marketing tool connections",
      "Data sync between your website, apps and back office",
    ],
    bestFor: ["Multi-tool teams", "Online businesses", "Product companies"],
    image:
      "/images/services/custom-web-development-services/custom-api-integration.webp",
    imageAlt: "API development and system integration",
  },
  {
    id: "c-pwa",
    altBg: true,
    reversed: true,
    eyebrow: "Progressive Web Apps",
    title: "Progressive Web App Development",
    desc: "Progressive web apps deliver app-like speed and features through the browser, without app store approval or separate native builds.",
    bullets: [
      "Installable on phones and desktops from the browser",
      "Fast loading and offline-friendly behavior",
      "Push-style engagement where supported",
      "One codebase for every device",
    ],
    bestFor: [
      "Field teams",
      "Customer apps",
      "Content and service platforms",
    ],
    image: "/images/services/custom-web-development-services/custom-pwa.webp",
    imageAlt: "Progressive web app development",
  },
  {
    id: "c-rebuild",
    altBg: false,
    reversed: false,
    eyebrow: "Rebuild & Modernization",
    title: "Website Rebuild and Modernization Without Losing Rankings",
    desc: "An outdated site costs trust, speed and leads. We rebuild it on a modern stack while preserving your content, URLs and search visibility.",
    bullets: [
      "Audit of code, content, speed and SEO",
      "Rebuild in React and Next.js for speed and flexibility",
      "301 redirects to protect rankings and links",
      "Safe data and content migration",
    ],
    bestFor: [
      "Slow legacy sites",
      "Unsupported platforms",
      "Outgrown websites",
    ],
    image: "/images/services/custom-web-development-services/custom-rebuild.webp",
    imageAlt: "Website rebuild and modernization",
  },
  {
    id: "c-support",
    altBg: true,
    reversed: true,
    eyebrow: "Support",
    title: "Maintenance and Support After Launch",
    desc: "Launch is the start, not the finish. We keep your application secure, updated and improving as your business and users change.",
    bullets: [
      "Bug fixes and performance tuning",
      "Security updates and dependency upgrades",
      "Uptime monitoring and backups",
      "New features delivered in short releases",
    ],
    bestFor: ["Live products", "Inherited code", "Growing user bases"],
    image: "/images/services/custom-web-development-services/custom-support.webp",
    imageAlt: "Custom web application maintenance and support",
  },
];

const techStackCards = [
  {
    title: "Front end",
    desc: "React and Next.js for fast, interactive, SEO-friendly interfaces.",
    icon: <Code2 className="w-5 h-5 text-primary" />,
  },
  {
    title: "Back end",
    desc: "Node.js services and REST APIs structured for security and speed.",
    icon: <Server className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Design",
    desc: "UI and UX designed in Figma and approved before development.",
    icon: <Palette className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Databases",
    desc: "Relational or document databases chosen to fit your data.",
    icon: <Database className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Hosting and deployment",
    desc: "Reliable hosting, automated deployment and backups.",
    icon: <HardDrive className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Analytics",
    desc: "Google Analytics 4 and Search Console configured at launch.",
    icon: <BarChart3 className="w-5 h-5 text-rose-500" />,
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Goals, users, workflows and technical constraints.",
  },
  {
    num: "02",
    title: "Design",
    desc: "User flows, wireframes and UI reviewed before code.",
  },
  {
    num: "03",
    title: "Development",
    desc: "Built in short iterations with working software you can test.",
  },
  {
    num: "04",
    title: "Testing",
    desc: "Functional, device, performance and security testing before every release.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "Deployment, data migration and handover with documentation.",
  },
  {
    num: "06",
    title: "Support",
    desc: "Monitoring, fixes and new features as you grow.",
  },
];

const qualitySecurityCards = [
  {
    title: "Code quality",
    desc: "Readable, documented code reviewed before it ships, so any developer can continue it.",
    icon: <FileCode2 className="w-5 h-5 text-primary" />,
  },
  {
    title: "Testing",
    desc: "Automated and manual tests catch problems before your users do.",
    icon: <CheckSquare className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Security",
    desc: "Secure authentication, input validation, encryption in transit and safe data handling.",
    icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Performance",
    desc: "Fast loads and efficient queries, with a 95+ Core Web Vitals target.",
    icon: <Zap className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "SEO-ready",
    desc: "Server-side rendering, clean structure and metadata for public pages.",
    icon: <Search className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Documentation",
    desc: "Clear handover notes and setup guides for your team.",
    icon: <BookOpen className="w-5 h-5 text-rose-500" />,
  },
];

const whyUsCards = [
  {
    title: "Design, build and growth together",
    desc: "One team for UI/UX, development, security, SEO and marketing.",
    icon: <Rocket className="w-5 h-5 text-primary" />,
  },
  {
    title: "You own the code",
    desc: "100% ownership of source code, designs and data. No lock-in.",
    icon: <Lock className="w-5 h-5 text-emerald-600" />,
  },
  {
    title: "Clear communication",
    desc: "Regular demos, honest timelines and plain-language updates.",
    icon: <MessageSquare className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Fixed scope and price",
    desc: "You know the scope, cost and delivery date before you sign.",
    icon: <Briefcase className="w-5 h-5 text-amber-500" />,
  },
];

const caseStudies = [
  {
    title: "SaaS dashboard",
    desc: "Slow legacy app rebuilt in React and Next.js. Load time now under 1.5 seconds.",
    image: "/images/services/custom-web-development-services/custom-case-1.webp",
    imageAlt: "Custom web application development project",
  },
  {
    title: "Commerce platform",
    desc: "Plugin-heavy store rebuilt on a lean architecture. Pages are 62% faster.",
    image: "/images/services/custom-web-development-services/custom-case-2.webp",
    imageAlt: "Custom portal development project",
  },
  {
    title: "Business portal",
    desc: "Manual spreadsheet process replaced with a secure web portal.",
    image: "/images/services/custom-web-development-services/custom-case-3.webp",
    imageAlt: "Custom SaaS platform development project",
  },
];

const pricingFactors = [
  {
    title: "Scope and features",
    desc: "Number of screens, user roles and features.",
    icon: <Layers className="w-5 h-5 text-primary" />,
  },
  {
    title: "Integrations",
    desc: "Payments, third-party APIs and existing systems.",
    icon: <Plug className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Design complexity",
    desc: "Custom interfaces and interactions take more time.",
    icon: <Sliders className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Scale and security",
    desc: "Expected users, data volume and compliance needs.",
    icon: <ShieldCheck className="w-5 h-5 text-amber-500" />,
  },
];

const industries = [
  "SaaS & Startups",
  "E-commerce & Retail",
  "Healthcare & Clinics",
  "Education",
  "Real Estate",
  "Logistics",
  "Professional Services",
  "Hospitality & Travel",
];

const engagementModels = [
  {
    title: "Fixed-Scope Project",
    desc: "Defined scope, price and timeline. Best for clear requirements.",
    featured: false,
    icon: <Briefcase className="w-5 h-5 text-primary" />,
  },
  {
    title: "Phased Build",
    desc: "Start with discovery or an MVP, then add features in stages.",
    featured: true,
    icon: <GitBranch className="w-5 h-5 text-primary" />,
  },
  {
    title: "Dedicated Support",
    desc: "Month-to-month maintenance, updates and new features after launch.",
    featured: false,
    icon: <Headphones className="w-5 h-5 text-[#3FC7B0]" />,
  },
];

const faqs = [
  {
    q: "What are custom web development services?",
    a: "Custom web development services cover designing and building web applications, portals, platforms and websites from scratch to fit your business needs, rather than adapting a template or ready-made product.",
  },
  {
    q: "What does a custom web development company do?",
    a: "A custom web development company plans, designs, builds, tests, launches and maintains bespoke web software, including front end, back end, databases, APIs and integrations.",
  },
  {
    q: "How much do custom web development services cost?",
    a: "It depends on scope, features, integrations and design complexity. We quote after discovery, with a fixed scope and price.",
  },
  {
    q: "How long does custom web development take?",
    a: "Small tools and MVPs can take weeks, while larger platforms take months. You get a clear timeline with milestones before work begins.",
  },
  {
    q: "Custom web development or a template: which is better?",
    a: "Templates are cheaper and quicker but limit features and performance. Custom development suits unique workflows, integrations, scale and products where the software is the business.",
  },
  {
    q: "Do I own the source code?",
    a: "Yes. You own the source code, designs and data. There is no lock-in.",
  },
  {
    q: "What technologies do you use?",
    a: "We commonly use React, Next.js and Node.js with REST APIs, and choose the stack that fits your project.",
  },
  {
    q: "Can you improve or take over existing code?",
    a: "Yes. We review existing code, then fix, extend or modernize it, or recommend a rebuild if that is cheaper long term.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. We offer month-to-month maintenance, monitoring, updates and new features, with no lock-in.",
  },
];

export default function CustomWebDevelopmentServicePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyUrl, setCompanyUrl] = useState("");
  const [projectType, setProjectType] = useState(projectTypeOptions[0]);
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
      `Company/Website: ${companyUrl.trim()}\n` +
      `Project type: ${projectType}\n` +
      `Budget: ${budget}\n` +
      `Details: ${m}`;

    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `Custom web development request\n${body}`
    )}`;
    const safeName = n.replace(/[<>&]/g, "");

    setStatus({
      type: "success",
      safeName,
      message: `Thanks, ${safeName}! Your email app should open with your request ready to send. If it does not,`,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Custom Web Development Estimate Request"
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
                Custom Web Development Services for Applications, Portals and Platforms Built Your Way
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Believers Software is a custom web development company. We design and build fast, secure, scalable web applications and platforms around your workflow. You own the code, with no lock-in.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#quote"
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
                    src="/images/services/custom-web-development-services/hero-custom-web-development.webp"
                    width={840}
                    height={640}
                    alt="Custom web development company team building a web application"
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

      {/* ================= FREE PROJECT ESTIMATE FORM ================= */}
      <section
        id="quote"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Project Estimate
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-5">
                Tell Us About Your Custom Web Development Project
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Share what you want to build, who will use it and any systems it has to connect to. Our custom web development company will reply with questions, a recommended approach and a clear estimate.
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
                Free, no obligation, and we reply within 1 business day. Your idea stays confidential.
              </p>
            </div>

            <div className="lg:col-span-6" id="estimate">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-amber-500 to-[#3FC7B0]" />
                <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-5">
                  Request your estimate
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="cwdev-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="cwdev-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cwdev-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="cwdev-email"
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
                        htmlFor="cwdev-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="cwdev-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cwdev-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Company / website
                      </label>
                      <input
                        id="cwdev-url"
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
                      htmlFor="cwdev-type"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you want to build?
                    </label>
                    <select
                      id="cwdev-type"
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
                      htmlFor="cwdev-budget"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Budget range
                    </label>
                    <select
                      id="cwdev-budget"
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
                      htmlFor="cwdev-details"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Describe your project *
                    </label>
                    <textarea
                      id="cwdev-details"
                      rows={3}
                      placeholder="What problem does it solve? Who will use it? Systems to connect?"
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
                    Please do not include passwords or confidential keys.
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
            Custom Web Development Services Built Around How Your Business Works
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-slate-600 text-base sm:text-[17px] leading-relaxed">
              <p>
                Ready-made platforms and templates are fine until your business needs something they were not built for. Then you pay for workarounds, plugins and compromises that slow your team and frustrate your customers.
              </p>
              <p>
                Our custom web development services remove those limits. As a custom web development company, we design and build web applications, portals, platforms and sites from the ground up, with exactly the features, workflows and performance you need.
              </p>
              <p>
                Everything is built with clean, documented code that you own, so you are never locked in and any developer can continue the work.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/50">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/custom-web-development-services/custom-web-development-overview.webp"
                    width={600}
                    height={480}
                    alt="Custom web development company team writing code for a web application"
                    className="w-full h-auto object-cover block"
                  />
                </div>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= WHY CUSTOM TABLE ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Custom
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              When Custom Web Development Is the Right Choice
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
                    Template or ready-made
                  </th>
                  <th className="py-4 px-6 font-saira font-bold text-sm uppercase tracking-wider text-[#3FC7B0]">
                    Custom web development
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
                    <td className="py-4 px-6 text-slate-500">{row.template}</td>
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
            Custom is not always the answer. We tell you honestly when a simpler option will do the job for less.
          </p>

          {/* CTA Band */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#16213e] to-[#0f172a] text-white p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-slate-800 shadow-xl shadow-slate-900/15">
            <div>
              <h3 className="text-xl sm:text-2xl font-saira font-bold text-white mb-1.5">
                Not sure custom is right for you?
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
                <span>Get a Free Project Estimate</span>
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
              Our Custom Web Development Services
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

      {/* ================= TECHNOLOGY ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Technology
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Modern Technology Chosen for Your Project
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {techStackCards.map((card) => (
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

          <p className="mt-7 text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            We choose the stack that fits your project, not the one we happen to prefer.
          </p>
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
              Our Custom Web Development Process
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
                Have a project in mind?
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Book a free consultation and get a clear plan upfront.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#quote"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
              >
                <span>Get a Free Project Estimate</span>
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

      {/* ================= QUALITY & SECURITY ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="mb-9">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Quality &amp; Security
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Quality, Security and Performance Built In
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {qualitySecurityCards.map((card) => (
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

      {/* ================= WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="mb-9 max-w-3xl">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software as Your Custom Web Development Company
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
              Recent Custom Web Projects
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
                <span>Get a Free Project Estimate</span>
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
              What Affects the Cost of Custom Web Development Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every project is different, so we quote after discovery. The main factors:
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
            You get a fixed scope, price and delivery date before work starts. Larger projects can be phased so you see value early.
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
              Custom Web Development for Businesses Like Yours
            </h2>
          </div>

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
                Custom Web Development FAQs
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
            Ready to Build With a Custom Web Development Company You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free project estimate. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Project Estimate</span>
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
