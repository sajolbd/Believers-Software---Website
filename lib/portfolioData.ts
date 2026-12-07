export interface PortfolioGalleryItem {
  src: string;
  caption: string;
  tag: string;
}

export interface PortfolioFeature {
  title: string;
  description: string;
}

export interface PortfolioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface PortfolioTechItem {
  name: string;
  role: string;
}

export interface PortfolioProcessStep {
  phase: string;
  title: string;
  summary: string;
}

export interface PortfolioProject {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  client: string;
  location: string;
  year: string;
  duration: string;
  industry: string;
  category: string;
  categorySlug: PortfolioCategorySlug;
  featured: boolean;
  liveUrl?: string;
  coverImage: string;
  mobileImage?: string;
  demoVideo?: string;
  accentColor: string;
  statLabel1: string;
  statValue1: string;
  statLabel2: string;
  statValue2: string;
  desc: string;
  overview: string;
  challenge: {
    title: string;
    description: string;
    painPoints: string[];
  };
  solution: {
    title: string;
    description: string;
    highlights: string[];
  };
  keyFeatures: PortfolioFeature[];
  metrics: PortfolioMetric[];
  gallery: PortfolioGalleryItem[];
  techStack: PortfolioTechItem[];
  deliverables: string[];
  processSteps: PortfolioProcessStep[];
  keywords: string[];
}

export const PORTFOLIO_CATEGORIES = [
  "All",
  "Custom Website",
  "SaaS & Web App",
  "E-Commerce",
] as const;

export type PortfolioCategorySlug = Exclude<
  (typeof PORTFOLIO_CATEGORIES)[number],
  "All"
>;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    slug: "ua-engineering-singapore",
    title: "UA Engineering Pte. Ltd. — Renovation & Building Services Platform",
    shortTitle: "UA Engineering Singapore",
    tagline:
      "A high-converting corporate & lead-generation web platform for a BCA-certified renovation, structural, M&E, and solar engineering firm in Singapore.",
    client: "UA Engineering Pte. Ltd.",
    location: "Singapore",
    year: "2026",
    duration: "5 Weeks",
    industry: "Construction, Renovation & Engineering",
    category: "Custom Website Development",
    categorySlug: "Custom Website",
    featured: true,
    liveUrl: "https://uaengineering.com.sg/",
    coverImage: "/images/portfolio/ua-engineering/cover.webp",
    mobileImage: "/images/portfolio/ua-engineering/mobile.webp",
    demoVideo: "/videos/portfolio/ua-engineering-demo.mp4",
    accentColor: "#7F1D1D",
    statLabel1: "Service Lines",
    statValue1: "6 Core Divisions",
    statLabel2: "Stack",
    statValue2: "Next.js + Tailwind",
    desc: "Built a fast, BCA-trust-focused corporate web platform for Singapore's UA Engineering featuring 6 service verticals, filterable project showcase, Calendly site-visit booking, and WhatsApp lead capture.",
    overview:
      "UA Engineering Pte. Ltd. delivers end-to-end renovation, structural repairs, painting, waterproofing, aluminium & glazing, M&E (electrical, plumbing, aircon), and solar panel installations across Singapore. Believers Software designed and engineered a modern Next.js corporate platform that positions their BCA-certified team with authority while making it effortless for residential and commercial property owners to schedule a site visit or request an immediate callback.",
    challenge: {
      title: "Unifying Six Diverse Engineering Divisions Without Overwhelming Visitors",
      description:
        "Property owners in Singapore search for specific urgent services—from roof waterproofing and rewiring to full commercial renovations. Presenting six distinct technical verticals clearly while capturing qualified leads on mobile required thoughtful information architecture.",
      painPoints: [
        "Needed to communicate BCA certification, safety compliance, and workmanship credibility within the first 5 seconds",
        "Required structured navigation across 6 major service lines and dozens of sub-services without clutter",
        "Property owners on mobile needed one-tap WhatsApp contact, phone dialing, and self-service Calendly site-visit booking",
        "Completed residential and commercial Singapore projects needed category filtering for instant buyer proof",
      ],
    },
    solution: {
      title: "Conversion-First Corporate Architecture Engineered on Next.js",
      description:
        "We crafted a crisp editorial-industrial visual language in deep crimson and navy paired with an interactive multi-slide hero, above-the-fold trust badges, an inline 'Let Us Call You' service selector, and a filterable Singapore projects showcase.",
      highlights: [
        "Interactive 7-slide hero carousel highlighting each core trade—electrical, painting, roofing, plumbing, steel fabrication, and turnkey renovation",
        "Dedicated filterable Completed Projects showcase covering Serangoon Avenue tiling, polycarbonate awnings, skylight steel frames, waterproofing, and exterior painting",
        "Dual-channel conversion engine combining Calendly appointment booking, quick callback lead form, and floating WhatsApp/phone action buttons",
        "Transparent 4-step workflow presentation (Free Site Visit → Quotation → Execution → Final Handover) and interactive FAQ accordion",
      ],
    },
    keyFeatures: [
      {
        title: "Multi-Trade Hero Showcase",
        description:
          "Dynamic hero slider cycling through core engineering services with direct WhatsApp and Site Visit Scheduling CTAs.",
      },
      {
        title: "Instant Callback Lead Form",
        description:
          "Service-specific 'Let Us Call You' intake widget routing inquiries by trade for faster Singapore response times.",
      },
      {
        title: "Filterable Completed Projects",
        description:
          "Interactive project portfolio organized across all 6 engineering categories with real Singapore site photography.",
      },
      {
        title: "Calendly Site Visit Booking",
        description:
          "Direct integration with Calendly enabling homeowners and facility managers to lock in on-site consultations.",
      },
      {
        title: "BCA Trust & Process Sections",
        description:
          "Structured credibility blocks highlighting BCA certification, skilled workforce, transparent pricing, and 4-step delivery.",
      },
      {
        title: "SEO-Ready Service & Blog Hub",
        description:
          "Server-rendered Next.js pages structured for local Singapore renovation, waterproofing, M&E, and solar search intent.",
      },
    ],
    metrics: [
      {
        value: "6",
        label: "Engineering Divisions",
        detail: "Structured into dedicated service paths & filters",
      },
      {
        value: "< 1.3s",
        label: "First Contentful Paint",
        detail: "Optimized Next.js rendering & responsive assets",
      },
      {
        value: "3-Tap",
        label: "Site Visit Booking",
        detail: "Direct Calendly, WhatsApp & callback funnel",
      },
      {
        value: "100%",
        label: "Mobile Responsive",
        detail: "Floating call & WhatsApp bar for on-site clients",
      },
    ],
    gallery: [
      {
        src: "/images/portfolio/ua-engineering/cover.webp",
        caption: "Interactive multi-slide hero with BCA trust badges, WhatsApp CTA & site visit scheduling",
        tag: "Hero & Navigation",
      },
      {
        src: "/images/portfolio/ua-engineering/screen-1.webp",
        caption: "Corporate overview highlighting BCA certification, skilled workforce & transparent pricing",
        tag: "Brand Authority",
      },
      {
        src: "/images/portfolio/ua-engineering/screen-2.webp",
        caption: "Six-division core services grid featuring real Singapore workmanship collages",
        tag: "Core Services",
      },
      {
        src: "/images/portfolio/ua-engineering/sub-projects.webp",
        caption: "Category-filterable Completed Projects showcase across residential & commercial sites",
        tag: "Projects Hub",
      },
      {
        src: "/images/portfolio/ua-engineering/sub-about.webp",
        caption: "About UA Engineering page communicating compliance, safety, and execution standards",
        tag: "About Page",
      },
    ],
    techStack: [
      { name: "Next.js", role: "SSR/SSG Framework & Routing" },
      { name: "React & TypeScript", role: "Interactive UI Components" },
      { name: "Tailwind CSS", role: "Responsive Design System" },
      { name: "Calendly Integration", role: "Automated Site Visit Scheduling" },
      { name: "WhatsApp Business CTA", role: "Instant Mobile Lead Capture" },
      { name: "Technical SEO", role: "Singapore Local Search Structure" },
    ],
    deliverables: [
      "Custom UI/UX Design & Brand Alignment",
      "Full-Stack Next.js Corporate Website",
      "6 Core Service Landing Flows",
      "Filterable Completed Projects Showcase",
      "Lead Capture & Calendly Appointment Funnel",
      "Mobile Optimization & Local SEO Setup",
    ],
    processSteps: [
      {
        phase: "01",
        title: "Discovery & Service Architecture",
        summary:
          "Mapped UA Engineering's 6 core divisions, BCA compliance proof points, and Singapore buyer journey into a clear sitemap.",
      },
      {
        phase: "02",
        title: "UI/UX & Trust-Centered Design",
        summary:
          "Created a bold crimson-and-navy industrial aesthetic balancing technical authority with effortless mobile lead capture.",
      },
      {
        phase: "03",
        title: "Next.js Engineering & Integrations",
        summary:
          "Built fast, responsive pages with interactive carousels, project category filters, Calendly booking, and WhatsApp CTAs.",
      },
      {
        phase: "04",
        title: "QA, Performance & Launch",
        summary:
          "Verified mobile responsiveness, image optimization, and search metadata across all service and project routes.",
      },
    ],
    keywords: [
      "UA Engineering Singapore",
      "Construction Website Design",
      "Renovation Company Web Development",
      "Next.js Corporate Website",
      "Believers Software Portfolio",
    ],
  },
  {
    id: 2,
    slug: "ecoshine-bangladesh",
    title: "Eco Shine Bangladesh — Bilingual D2C E-Commerce Storefront",
    shortTitle: "Eco Shine Bangladesh",
    tagline:
      "A high-velocity bilingual Bangla & English e-commerce platform for eco-friendly car care, foaming gels, and household surface-protection products across Bangladesh.",
    client: "Eco Shine Bangladesh",
    location: "Dhaka, Bangladesh",
    year: "2026",
    duration: "4 Weeks",
    industry: "D2C E-Commerce & Eco Cleaning Products",
    category: "E-Commerce Development",
    categorySlug: "E-Commerce",
    featured: true,
    liveUrl: "https://www.ecoshinebd.com/",
    coverImage: "/images/portfolio/ecoshine-bd/cover.webp",
    mobileImage: "/images/portfolio/ecoshine-bd/mobile.webp",
    demoVideo: "/videos/portfolio/ecoshine-bd-demo.mp4",
    accentColor: "#10B981",
    statLabel1: "Checkout Flow",
    statValue1: "1-Tap COD & WhatsApp",
    statLabel2: "Stack",
    statValue2: "Next.js + Tailwind",
    desc: "Designed and built a bilingual D2C storefront for Eco Shine Bangladesh with an interactive 3D hero showcase, combo offer packs, instant BDT pricing, Cash-on-Delivery ordering, and 1-tap hotline/WhatsApp conversion.",
    overview:
      "Eco Shine Bangladesh supplies eco-friendly car wash foaming gels (Bubble Boss Colour Guard), bike & car waxes, commercial 5-liter cleaners, and tank & pipe care combos nationwide. Believers Software engineered a conversion-focused Next.js storefront tailored specifically for Bangladeshi online shoppers—combining bilingual Bangla/English copy, prominent Cash-on-Delivery trust signals, high-impact combo offer sections, and frictionless one-tap ordering via web cart, phone hotline, or WhatsApp.",
    challenge: {
      title: "Designing for High-Conversion D2C & Social-Ad Traffic in Bangladesh",
      description:
        "Most D2C buyers in Bangladesh arrive from Facebook and Instagram campaigns on mobile devices and prefer either rapid Cash-on-Delivery checkout or immediate confirmation over WhatsApp/phone without multi-page account signups.",
      painPoints: [
        "Needed immediate product discovery across 25+ individual SKUs, 5L commercial packs, and free-delivery combo bundles",
        "Shoppers needed effortless Bangla & English readability with transparent BDT discount strikethrough pricing",
        "Multi-step cart checkouts cause high drop-off on mobile ad traffic—buyers expect direct order, hotline, and WhatsApp buttons on every card",
        "Required fast page loads on 4G mobile networks despite rich product photography and promotional carousels",
      ],
    },
    solution: {
      title: "Frictionless Bilingual Storefront Built Around Rapid Impulse Conversion",
      description:
        "We built an energetic emerald-and-white storefront anchored by a stacked 3D featured product showcase, an animated Cash-on-Delivery announcement ticker, instant search bar, floating live cart indicator, and triple-action product cards.",
      highlights: [
        "Interactive stacked hero showcase spotlighting hero SKUs like Bubble Boss Colour Guard Foaming Gel & Car/Bike Wax",
        "Dedicated 'Combo Offer Packs (Free Delivery)' merchandising band to lift average order value with clear BDT savings",
        "Every product card pairs 'অর্ডার করুন' (Order Now), Add-to-Cart, Quick View, Hotline Call, and WhatsApp Chat actions",
        "Persistent floating cart badge (`আপনার কার্ট`) and top ticker reinforcing 100% original products and nationwide Cash on Delivery",
      ],
    },
    keyFeatures: [
      {
        title: "Interactive Featured Product Deck",
        description:
          "Eye-catching stacked card carousel in the hero displaying ratings, hot-deal badges, and top-selling Bubble Boss formulas.",
      },
      {
        title: "Triple-Action Conversion Cards",
        description:
          "Each SKU offers one-tap Direct Order, Cart, Quick View, Phone Hotline, and WhatsApp ordering right from the catalog grid.",
      },
      {
        title: "Combo Offer & Free Delivery Engine",
        description:
          "Dedicated bundle merchandising section showcasing multi-product packs with discount strikethrough pricing in BDT (৳).",
      },
      {
        title: "Instant Product & Category Search",
        description:
          "Prominent hero search bar and category navigation covering Cleaning Products, Commercial 5L Packs, and Houseware.",
      },
      {
        title: "Bilingual Bangla + English UX",
        description:
          "Natural Bangla promotional copy, delivery assurances, and CTAs paired with clean English product specifications.",
      },
      {
        title: "Floating Cart & Trust Footer",
        description:
          "Always-accessible cart counter and trust pillars highlighting 100% originality, Cash on Delivery, and nationwide shipping.",
      },
    ],
    metrics: [
      {
        value: "3-Way",
        label: "Instant Order Channels",
        detail: "Web checkout, WhatsApp & hotline per card",
      },
      {
        value: "25+",
        label: "SKUs & Combo Packs",
        detail: "Retail, combo bundles & 5L commercial range",
      },
      {
        value: "100%",
        label: "Nationwide COD UX",
        detail: "Tailored for Bangladesh mobile D2C buyers",
      },
      {
        value: "Bilingual",
        label: "Bangla & English",
        detail: "Culturally tuned conversion copy & badges",
      },
    ],
    gallery: [
      {
        src: "/images/portfolio/ecoshine-bd/cover.webp",
        caption: "Hero storefront featuring interactive 3D Bubble Boss product showcase, search bar & floating cart",
        tag: "Storefront Hero",
      },
      {
        src: "/images/portfolio/ecoshine-bd/screen-2.webp",
        caption: "Combo Offer packs & Cleaning Products catalog with BDT strikethrough pricing and triple-action buttons",
        tag: "Catalog & Combos",
      },
      {
        src: "/images/portfolio/ecoshine-bd/screen-3.webp",
        caption: "Bubble Boss Colour Guard foaming gels, pet care & Tank Guard SKU grid with hot-deal merchandising",
        tag: "Product Grid",
      },
      {
        src: "/images/portfolio/ecoshine-bd/screen-1.webp",
        caption: "Brand trust assurances (100% original, Cash on Delivery, fast nationwide delivery) & official contact footer",
        tag: "Trust & Footer",
      },
    ],
    techStack: [
      { name: "Next.js", role: "Fast E-Commerce Frontend & Routing" },
      { name: "React & TypeScript", role: "Interactive Cart & Product Flows" },
      { name: "Tailwind CSS", role: "Responsive Retail UI System" },
      { name: "Bilingual Typography", role: "Bangla + English Merchandising" },
      { name: "WhatsApp Commerce", role: "Direct Chat-to-Order Conversion" },
      { name: "COD Order Funnel", role: "Bangladesh D2C Checkout Experience" },
    ],
    deliverables: [
      "Bilingual E-Commerce UI/UX Design",
      "Interactive 3D Hero Product Showcase",
      "Dynamic Category & Combo Merchandising Grid",
      "Floating Cart & Rapid COD Checkout Flow",
      "WhatsApp & Hotline Conversion Integration",
      "Mobile-First Performance Optimization",
    ],
    processSteps: [
      {
        phase: "01",
        title: "D2C Conversion Research",
        summary:
          "Analyzed social-commerce purchasing patterns in Bangladesh to eliminate checkout friction for mobile buyers.",
      },
      {
        phase: "02",
        title: "Brand & Merchandising Design",
        summary:
          "Paired Eco Shine's clean green identity with bold deal badges, combo callouts, and clear Bangla trust messaging.",
      },
      {
        phase: "03",
        title: "Storefront Development",
        summary:
          "Built the Next.js catalog, interactive featured deck, live search, floating cart, and WhatsApp/hotline actions.",
      },
      {
        phase: "04",
        title: "Speed & Mobile Verification",
        summary:
          "Tuned image loading and responsive layouts so product grids stay snappy even on mid-range mobile connections.",
      },
    ],
    keywords: [
      "Eco Shine Bangladesh",
      "Bangladesh E-Commerce Website",
      "D2C Storefront Development",
      "Next.js E-Commerce",
      "Believers Software Portfolio",
    ],
  },
  {
    id: 3,
    slug: "pharmacookies-cloud-pos",
    title: "PharmaCookies Cloud — Multi-Tenant SaaS Pharmacy POS & ERP",
    shortTitle: "PharmaCookies Cloud SaaS",
    tagline:
      "A full-scale multi-tenant SaaS pharmacy POS, automated FEFO expiry management, multi-branch ERP, and local bKash/Nagad subscription platform engineered by Believers Software.",
    client: "PharmaCookies Cloud",
    location: "Bangladesh (Nationwide SaaS)",
    year: "2026",
    duration: "10 Weeks",
    industry: "Healthcare SaaS & Pharmacy ERP",
    category: "SaaS & Web Application",
    categorySlug: "SaaS & Web App",
    featured: true,
    liveUrl: "https://pharmacookies.vercel.app/",
    coverImage: "/images/portfolio/pharmacookies/cover.webp",
    mobileImage: "/images/portfolio/pharmacookies/mobile.webp",
    demoVideo: "/videos/portfolio/pharmacookies-demo.mp4",
    accentColor: "#10B981",
    statLabel1: "Architecture",
    statValue1: "Multi-Tenant SaaS",
    statLabel2: "Catalog",
    statValue2: "22 BD Pharma Cos.",
    desc: "Architected and built a dark-mode multi-tenant SaaS Pharmacy POS & Cloud ERP with sub-second FEFO batch picking, strict tenant isolation, custom subdomains, and bKash/Nagad/SSLCommerz billing.",
    overview:
      "PharmaCookies Cloud is a modern multi-tenant SaaS platform built from the ground up by Believers Software for independent pharmacies and multi-branch healthcare chains across Bangladesh. It unifies high-speed barcode POS billing with automated First-Expired-First-Out (FEFO) batch control, 80mm thermal receipts, a preloaded 22-company Bangladesh medicine catalog (Square, Beximco, Incepta, Healthcare, Navana & more), atomic inter-branch stock transfers, and a Super Admin SaaS billing engine supporting bKash, Nagad, and SSLCommerz.",
    challenge: {
      title: "Replacing Legacy Desktop Pharmacy Software With Secure Multi-Tenant Cloud ERP",
      description:
        "Pharmacies face costly expiry losses, fragmented multi-branch stock visibility, and slow billing queues—while SaaS operators need rock-solid tenant isolation and local Bangladeshi subscription payment workflows.",
      painPoints: [
        "Counter staff need sub-second barcode scanning with automatic FEFO batch selection so near-expiry medicines are never missed",
        "Every pharmacy tenant's prescriptions, ledgers, and stock must be strictly isolated via server-enforced tenant scoping",
        "Multi-branch chains require atomic stock transfers, separate branch cash registers, and real-time P&L reporting",
        "SaaS onboarding had to support BDT pricing tiers, custom pharmacy subdomains, promo codes, and bKash/Nagad TrxID verification",
      ],
    },
    solution: {
      title: "Enterprise-Grade Multi-Tenant SaaS Engineered for Speed & Clarity",
      description:
        "We engineered a distinctive obsidian-and-emerald SaaS brand experience backed by strict multi-tenant RBAC architecture, automated FEFO logic, self-serve pharmacy onboarding with payment proof verification, and comprehensive Super Admin analytics.",
      highlights: [
        "Sub-second barcode POS with automated FEFO batch picking, split payments, customer dues, loyalty points, and 80mm thermal receipt printing",
        "Strict server-verified `tenantId` isolation with rotating JWT sessions, role-based access (Owner, Branch Manager, Pharmacist, Cashier), and audit logs",
        "4 transparent BDT SaaS plans (Free Starter ৳0 to Enterprise Chain ৳7,990/mo) with Monthly/Yearly (~17% savings) toggle",
        "Streamlined onboarding supporting custom `.pharmacookies.com` subdomains, 22 preloaded BD pharma companies, and instant bKash/Nagad/Card/Bank subscription proof",
      ],
    },
    keyFeatures: [
      {
        title: "Sub-Second FEFO Barcode POS",
        description:
          "Barcode-ready checkout automatically picking earliest-expiring stock batches with split payment support and 80mm thermal receipts.",
      },
      {
        title: "Strict Multi-Tenant Isolation & RBAC",
        description:
          "Server-enforced `tenantId` scoping across every query and ledger with rotating JWT tokens and custom staff roles.",
      },
      {
        title: "22-Company BD Medicine Catalog",
        description:
          "Preloaded catalog covering Square, Beximco, Incepta, Healthcare, Navana, and 17+ major Bangladeshi pharmaceutical manufacturers.",
      },
      {
        title: "Multi-Branch ERP & Transfers",
        description:
          "Real-time stock visibility, atomic inter-branch transfers, branch-level cash registers, and consolidated P&L analytics.",
      },
      {
        title: "Local SaaS Billing & Onboarding",
        description:
          "Self-serve pharmacy registration with custom subdomains, promo codes, and bKash/Nagad/SSLCommerz TrxID approval workflows.",
      },
      {
        title: "SaaS Super Admin Console",
        description:
          "Tracks MRR, ARR, churn, pharmacy approvals, branch/SKU quotas, and automated 7-day renewal email reminders.",
      },
    ],
    metrics: [
      {
        value: "22+",
        label: "BD Pharma Catalogs",
        detail: "Preloaded & ready on day-one onboarding",
      },
      {
        value: "4 Tiers",
        label: "BDT SaaS Plans",
        detail: "From solo counter (৳0) to 500K-SKU chains",
      },
      {
        value: "FEFO",
        label: "Automated Batch Picking",
        detail: "Prevents costly expired-medicine write-offs",
      },
      {
        value: "100%",
        label: "Tenant Data Isolation",
        detail: "Server-verified tenantId & RBAC audit trails",
      },
    ],
    gallery: [
      {
        src: "/images/portfolio/pharmacookies/cover.webp",
        caption: "Dark-mode SaaS hero spotlighting Multi-Tenant Pharmacy POS, FEFO protection & local payment badges",
        tag: "SaaS Landing Hero",
      },
      {
        src: "/images/portfolio/pharmacookies/screen-2.webp",
        caption: "Transparent 4-tier BDT SaaS pricing matrix with Monthly/Yearly toggle & Believers Software credit",
        tag: "SaaS Pricing",
      },
      {
        src: "/images/portfolio/pharmacookies/sub-register.webp",
        caption: "Pharmacy SaaS onboarding flow with custom subdomain, plan selector & bKash/Nagad TrxID submission",
        tag: "Tenant Onboarding",
      },
      {
        src: "/images/portfolio/pharmacookies/sub-login.webp",
        caption: "Enterprise workspace sign-in featuring security highlights, 22-company catalog & RBAC overview",
        tag: "Workspace Auth",
      },
    ],
    techStack: [
      { name: "Next.js & React", role: "Full-Stack SaaS Application" },
      { name: "TypeScript", role: "Type-Safe ERP & Ledger Logic" },
      { name: "Tailwind CSS", role: "Obsidian & Emerald Design System" },
      { name: "Multi-Tenant RBAC", role: "Server-Verified Tenant Isolation" },
      { name: "JWT Rotation", role: "Encrypted Session Security" },
      { name: "bKash / Nagad / SSLCommerz", role: "POS & SaaS Subscription Billing" },
    ],
    deliverables: [
      "Multi-Tenant SaaS System Architecture",
      "Dark-Mode Marketing & Pricing Platform",
      "Self-Serve Pharmacy Onboarding & Billing Flow",
      "FEFO Inventory & Barcode POS Engine",
      "Multi-Branch Transfer & P&L Analytics",
      "Super Admin SaaS Management Console",
    ],
    processSteps: [
      {
        phase: "01",
        title: "Pharmacy Domain & Multi-Tenant Architecture",
        summary:
          "Designed strict tenant isolation, FEFO batch picking algorithms, and multi-branch inventory schemas tailored to Bangladesh pharmacies.",
      },
      {
        phase: "02",
        title: "Premium SaaS Brand & Interface Design",
        summary:
          "Crafted an obsidian-and-emerald UI with refined typography that feels fast, trustworthy, and unmistakably modern.",
      },
      {
        phase: "03",
        title: "POS, ERP & Local Billing Engineering",
        summary:
          "Built barcode checkout, 80mm thermal printing, RBAC controls, custom subdomain onboarding, and bKash/Nagad billing flows.",
      },
      {
        phase: "04",
        title: "Security Hardening & Production Rollout",
        summary:
          "Verified server-enforced tenant boundaries, rotating tokens, and quota enforcement across all four SaaS tiers.",
      },
    ],
    keywords: [
      "PharmaCookies Cloud",
      "Pharmacy POS SaaS Bangladesh",
      "Multi-Tenant SaaS Development",
      "Healthcare Cloud ERP",
      "Believers Software Portfolio",
    ],
  },
  {
    id: 4,
    slug: "bayshore-hr-hrms",
    title: "Bayshore HR — Unified HRMS & Cross-Platform Employee Portal",
    shortTitle: "Bayshore HR Portal",
    tagline:
      "A secure corporate HR management system, employee self-service web portal, and native Android & iOS companion distribution hub built for Bayshore Communication.",
    client: "Bayshore Communication",
    location: "United States & Bangladesh",
    year: "2026",
    duration: "8 Weeks",
    industry: "Enterprise HRMS & Workforce Operations",
    category: "SaaS & Web Application",
    categorySlug: "SaaS & Web App",
    featured: true,
    liveUrl: "https://bayshore-hr.vercel.app/",
    coverImage: "/images/portfolio/bayshore-hr/cover.webp",
    mobileImage: "/images/portfolio/bayshore-hr/mobile.webp",
    demoVideo: "/videos/portfolio/bayshore-hr-demo.mp4",
    accentColor: "#EA580C",
    statLabel1: "Platforms",
    statValue1: "Web + Android + iOS",
    statLabel2: "Security",
    statValue2: "HttpOnly JWT Auth",
    desc: "Built a unified corporate HRMS & Employee Self-Service portal for Bayshore Communication with invite-only Super Admin onboarding, HttpOnly JWT security, and native Android (APK) & iOS (SwiftUI) app distribution.",
    overview:
      "Bayshore Communication needed a centralized, security-first Human Resource Management System (HRMS) to manage attendance, employee onboarding, and workforce operations across distributed teams. Believers Software engineered Bayshore HR—a sleek Next.js web portal paired with native Android (`Bayshore-HR.apk` v1.0.7) and native iOS (`Swift & SwiftUI` for iOS 17+) mobile apps, protected by invite-only Super Admin provisioning and HttpOnly JWT authentication.",
    challenge: {
      title: "Unifying Secure Workforce Access Across Web, Android, and iOS",
      description:
        "Growing agencies struggle with fragmented spreadsheets, unverified signups, and inconsistent attendance tracking between office desktops and mobile employees. Bayshore Communication needed a locked-down internal HR ecosystem that felt effortless for staff to adopt.",
      painPoints: [
        "Public self-registration was unacceptable—every employee account needed exclusive Super Admin invitation and email activation",
        "Sensitive HR records required hardened session management using HttpOnly JWT cookies instead of vulnerable client-side storage",
        "Employees needed one clean starting point to sign in on the web or install the official Android and iOS attendance apps",
        "Password recovery had to remain simple and time-bounded without exposing internal employee directories",
      ],
    },
    solution: {
      title: "Zero-Clutter Corporate Portal With Native Mobile App Distribution",
      description:
        "We delivered a crisp, high-trust enterprise portal anchored by Bayshore's signature orange brand mark, hardened HttpOnly JWT auth, timed 1-hour password reset modals, and direct download cards for both Android and iOS builds.",
      highlights: [
        "Invite-only employee onboarding controlled exclusively by Super Admin with work-email activation links",
        "Hardened authentication flow powered by HttpOnly JWT cookies and time-limited (1-hour) secure credential reset modals",
        "Built-in native app distribution hub delivering Android (`Bayshore-HR.apk` v1.0.7) and iOS (`Swift & SwiftUI`, iOS 17+) right from the portal",
        "Clean responsive interface ensuring seamless daily HR & attendance workflows on both desktop browsers and smartphones",
      ],
    },
    keyFeatures: [
      {
        title: "Invite-Only Super Admin Onboarding",
        description:
          "Eliminates unauthorized access by provisioning employees exclusively through Super Admin email invitations.",
      },
      {
        title: "HttpOnly JWT Session Security",
        description:
          "Protects corporate HR and attendance endpoints against XSS token theft using secure HttpOnly JWT cookies.",
      },
      {
        title: "Native Android App (v1.0.7)",
        description:
          "Direct APK distribution directly from the portal for instant employee attendance check-ins and HR self-service.",
      },
      {
        title: "Native iOS App (Swift & SwiftUI)",
        description:
          "Purpose-built iOS 17+ companion experience engineered with Swift & SwiftUI for smooth Apple ecosystem performance.",
      },
      {
        title: "Time-Bounded Credential Recovery",
        description:
          "Clean modal-based 'Forgot Your Password?' workflow issuing secure password reset links valid for 1 hour.",
      },
      {
        title: "Unified Employee Self-Service",
        description:
          "Single corporate gateway connecting workforce profiles, attendance logs, leave workflows, and HR administration.",
      },
    ],
    metrics: [
      {
        value: "3",
        label: "Supported Platforms",
        detail: "Web Dashboard + Android APK + iOS SwiftUI",
      },
      {
        value: "HttpOnly",
        label: "JWT Cookie Auth",
        detail: "Enterprise-grade session protection",
      },
      {
        value: "1-Hour",
        label: "Reset Token TTL",
        detail: "Time-bounded secure password recovery",
      },
      {
        value: "100%",
        label: "Admin-Provisioned",
        detail: "Zero public signup attack surface",
      },
    ],
    gallery: [
      {
        src: "/images/portfolio/bayshore-hr/cover.webp",
        caption: "Unified Bayshore HR corporate sign-in gateway with Android APK & iOS SwiftUI app download hub",
        tag: "Corporate Portal",
      },
      {
        src: "/images/portfolio/bayshore-hr/screen-1.webp",
        caption: "Interactive verified corporate email sign-in state with invite-only onboarding guidance",
        tag: "Employee Auth",
      },
      {
        src: "/images/portfolio/bayshore-hr/screen-2.webp",
        caption: "Time-bounded 'Forgot Your Password?' modal issuing secure 1-hour corporate reset links",
        tag: "Credential Recovery",
      },
      {
        src: "/images/portfolio/bayshore-hr/mobile.webp",
        caption: "Mobile-first responsive employee portal for seamless smartphone login and app downloads",
        tag: "Mobile Experience",
      },
    ],
    techStack: [
      { name: "Next.js & React", role: "Enterprise Web Portal" },
      { name: "TypeScript & Tailwind", role: "Design System & Type Safety" },
      { name: "HttpOnly JWT Auth", role: "Secure Session Architecture" },
      { name: "Android (APK v1.0.7)", role: "Mobile Attendance & HR App" },
      { name: "Swift & SwiftUI", role: "Native iOS 17+ Companion App" },
      { name: "RBAC Provisioning", role: "Super Admin Invite Onboarding" },
    ],
    deliverables: [
      "HRMS Web Portal UI/UX & Engineering",
      "HttpOnly JWT Authentication & Recovery Flow",
      "Super Admin Invite-Only Onboarding Architecture",
      "Android HR & Attendance Companion App",
      "iOS SwiftUI Companion Application",
      "Direct Mobile App Distribution Gateway",
    ],
    processSteps: [
      {
        phase: "01",
        title: "HR Workflow & Security Scoping",
        summary:
          "Defined role hierarchies, invite-only employee onboarding, attendance rules, and HttpOnly JWT security boundaries.",
      },
      {
        phase: "02",
        title: "Enterprise UI System Design",
        summary:
          "Crafted a focused, distraction-free corporate aesthetic reflecting Bayshore Communication's brand identity.",
      },
      {
        phase: "03",
        title: "Cross-Platform Web & Mobile Build",
        summary:
          "Engineered the Next.js portal alongside native Android and SwiftUI iOS companion apps with unified API auth.",
      },
      {
        phase: "04",
        title: "Security Audit & Internal Rollout",
        summary:
          "Validated cookie flags, reset-link expiration, and cross-device responsiveness before company-wide deployment.",
      },
    ],
    keywords: [
      "Bayshore HR",
      "Custom HRMS Development",
      "Employee Portal Web App",
      "Cross-Platform HR App",
      "Believers Software Portfolio",
    ],
  },
  {
    id: 5,
    slug: "playzone-cricket-marketplace",
    title: "PLAYZONE — Cricket Gear E-Commerce & Expert Booking Marketplace",
    shortTitle: "PLAYZONE Cricket",
    tagline:
      "Bangladesh's premier cricket equipment e-commerce platform (New & Grade-A Pre-Owned gear), shoppable video reviews hub, and verified cricket expert hiring marketplace.",
    client: "PLAYZONE Cricket",
    location: "Dhaka, Bangladesh",
    year: "2026",
    duration: "9 Weeks",
    industry: "Sports E-Commerce & Two-Sided Marketplace",
    category: "E-Commerce Development",
    categorySlug: "E-Commerce",
    featured: true,
    liveUrl: "https://playzone-yk26.vercel.app/",
    coverImage: "/images/portfolio/playzone/cover.webp",
    mobileImage: "/images/portfolio/playzone/mobile.webp",
    demoVideo: "/videos/portfolio/playzone-demo.mp4",
    accentColor: "#84CC16",
    statLabel1: "Ecosystem",
    statValue1: "Store + 19 Experts",
    statLabel2: "Stack",
    statValue2: "Next.js + Tailwind",
    desc: "Built a high-energy sports commerce and two-sided marketplace combining new & Grade-A pre-owned cricket gear, shoppable vertical video reviews, pre-orders, and verified cricket coach/expert booking.",
    overview:
      "PLAYZONE is more than an online cricket store—it is a complete digital ecosystem for players, academies, and tournament organizers in Bangladesh. Believers Software engineered a bold, athletic Next.js platform that seamlessly merges a multi-brand e-commerce storefront (English & Kashmir Willow bats from SG, Kookaburra, MRF, SS TON, GM, Gray-Nicolls, CEAT, DSC—both New and Grade-A Pre-Owned), an interactive shoppable cricket video reviews feed, and a full 'Hire Cricket Experts' marketplace featuring 19+ verified coaches, net bowlers, sidearm throwers, sports physios, umpires, bat repair craftsmen, and 4K drone match analysts.",
    challenge: {
      title: "Merging Retail Commerce, Pre-Owned Gear & Service Booking Into One Cohesive UX",
      description:
        "Combining physical product commerce (with New vs. Pre-Owned grading and 2026 willow pre-orders) alongside a bookable talent marketplace and video content hub risks becoming visually fragmented unless engineered around a unified design system.",
      painPoints: [
        "Needed clear merchandising differentiation between brand-new flagship gear and inspected Grade-A Pre-Owned equipment",
        "Players wanted to watch real gear reviews and batting tips before investing ৳7,000–৳15,000+ in English Willow bats",
        "Cricket academies and players lacked a structured directory to filter and book coaches, throwers, umpires, physios, and bat repair craftsmen",
        "Required bilingual (EN/BN) readiness, express Dhaka delivery promos, pre-order campaigns, and a community foundation hub",
      ],
    },
    solution: {
      title: "Athletic Dark-and-Lime Commerce Architecture Built for Cricket Enthusiasts",
      description:
        "We crafted a high-energy stadium-inspired aesthetic pairing crisp white product grids with pitch-black navigation and electric lime CTAs, uniting commerce, video discovery, and expert booking into one seamless platform.",
      highlights: [
        "Editorial bento hero pairing a 5-slide Cricket Bats banner with instant entry cards for 'Hire Experts' and 'Pre-Owned Picks'",
        "Shoppable vertical video review carousel (`@playzone.cricket`) filterable by Bat, Ball, Gloves, Helmet, Pad, and Shoe with live BDT price tags",
        "Full 'Hire Cricket Experts' marketplace with multi-facet category filters (Coaches, Net Bowlers, Fitness & Physio, Match Officials, Bat Repairs, Broadcast & Video), ratings, hourly/match rates, and 1-click 'Book Now'",
        "Segmented product shelves ('Bats for Every Innings', 'Batting Essentials', 'Bowling & Fielding', 'Shoes & Kit Bags') with willow-type & pre-owned tabs",
      ],
    },
    keyFeatures: [
      {
        title: "New & Grade-A Pre-Owned Storefront",
        description:
          "Curated catalog across 12+ cricket categories with transparent 'NEW' and 'PRE-OWNED - GRADE A' condition badges and star ratings.",
      },
      {
        title: "Hire Cricket Experts Marketplace",
        description:
          "Two-sided directory of 19+ verified coaches, net bowlers, sidearm throwers, umpires, physios, bat repairers, and match videographers.",
      },
      {
        title: "Shoppable Video Reviews Carousel",
        description:
          "Short-form vertical gear review & safety test videos linked directly to product pricing and filterable by equipment type.",
      },
      {
        title: "2026 English Willow Pre-Orders & Offers",
        description:
          "Dedicated Pre-order, Offers, and 'Invite a Cricketer' community growth funnels built directly into top navigation.",
      },
      {
        title: "Multi-Facet Search & Filtering",
        description:
          "Instant header search, willow-grade tabs, and sidebar expert type/sort filters for rapid product and talent discovery.",
      },
      {
        title: "Bilingual Switcher & Social Hub",
        description:
          "Built-in language switcher (`EN`), live cart counter, and cross-platform community bar linking Facebook, Instagram, TikTok & YouTube.",
      },
    ],
    metrics: [
      {
        value: "12+",
        label: "Gear Categories",
        detail: "New & Grade-A Pre-Owned flagship cricket brands",
      },
      {
        value: "19+",
        label: "Verified Experts",
        detail: "Coaches, throwers, physios, umpires & repairers",
      },
      {
        value: "10+",
        label: "Shoppable Videos",
        detail: "Filterable short-form gear reviews & tests",
      },
      {
        value: "2-in-1",
        label: "Commerce + Booking",
        detail: "Unified retail store & expert service marketplace",
      },
    ],
    gallery: [
      {
        src: "/images/portfolio/playzone/cover.webp",
        caption: "Stadium-inspired bento hero showcasing English Willow Bats, Hire Experts & Pre-Owned Picks",
        tag: "Storefront Hero",
      },
      {
        src: "/images/portfolio/playzone/screen-1.webp",
        caption: "Shoppable '@playzone.cricket' vertical video reviews carousel filterable by gear category",
        tag: "Shoppable Video Feed",
      },
      {
        src: "/images/portfolio/playzone/screen-2.webp",
        caption: "Verified cricket coaches carousel & 'Bats for Every Innings' shelf with English/Kashmir/Pre-Owned tabs",
        tag: "Experts & Bat Catalog",
      },
      {
        src: "/images/portfolio/playzone/sub-experts.webp",
        caption: "Dedicated 'Hire Cricket Experts in Bangladesh' marketplace with facet filters & 'Join as Expert' CTA",
        tag: "Expert Marketplace",
      },
      {
        src: "/images/portfolio/playzone/sub-bats.webp",
        caption: "Dedicated Cricket Bats category view with brand curation and New/Pre-Owned availability",
        tag: "Category Store",
      },
    ],
    techStack: [
      { name: "Next.js & React", role: "Commerce & Marketplace Framework" },
      { name: "TypeScript", role: "Catalog, Cart & Booking State" },
      { name: "Tailwind CSS", role: "Athletic Pitch-Black & Lime UI" },
      { name: "Shoppable Video UI", role: "Interactive Gear Review Carousel" },
      { name: "Marketplace Filters", role: "Multi-Facet Expert Discovery" },
      { name: "Responsive Commerce", role: "Mobile-First Dhaka Express Funnel" },
    ],
    deliverables: [
      "Sports Brand UI/UX & Bento Hero System",
      "New & Pre-Owned E-Commerce Catalog",
      "Hire Cricket Experts Booking Marketplace",
      "Shoppable Video Reviews Carousel",
      "Pre-Order, Offers & Community Foundation Pages",
      "Mobile Optimization & Performance Tuning",
    ],
    processSteps: [
      {
        phase: "01",
        title: "Ecosystem & Marketplace Mapping",
        summary:
          "Structured product taxonomy (New vs. Pre-Owned), expert roles, and video discovery flows into a unified architecture.",
      },
      {
        phase: "02",
        title: "High-Energy Sports Design System",
        summary:
          "Designed an unmistakable electric-lime and pitch-black visual language optimized for product photography and quick scanning.",
      },
      {
        phase: "03",
        title: "Commerce, Video & Booking Engineering",
        summary:
          "Built filterable bat/gear shelves, shoppable video feeds, cart flows, and the 19-expert booking directory in Next.js.",
      },
      {
        phase: "04",
        title: "Cross-Device QA & Launch",
        summary:
          "Polished mobile drawers, responsive grids, and fast category navigation across every store and marketplace route.",
      },
    ],
    keywords: [
      "PLAYZONE Cricket Bangladesh",
      "Cricket Equipment E-Commerce",
      "Sports Marketplace Development",
      "Next.js E-Commerce Marketplace",
      "Believers Software Portfolio",
    ],
  },
  {
    id: 6,
    slug: "fashion-legacy",
    title: "Fashion Legacy — Bilingual Fordeal-Style E-Commerce Platform",
    shortTitle: "Fashion Legacy",
    tagline:
      "A bilingual English & Bangla, Fordeal-style multi-category e-commerce platform for outfits, footwear, luxury watches, and lifestyle goods with 100% Cash-on-Delivery commerce across Bangladesh.",
    client: "Fashion Legacy",
    location: "Uttara, Dhaka, Bangladesh",
    year: "2026",
    duration: "6 Weeks",
    industry: "Fashion & Multi-Category E-Commerce",
    category: "E-Commerce Development",
    categorySlug: "E-Commerce",
    featured: true,
    liveUrl: "https://fashionlegacy.live/",
    coverImage: "/images/portfolio/fashion-legacy/cover.webp",
    mobileImage: "/images/portfolio/fashion-legacy/mobile.webp",
    accentColor: "#D5A21B",
    statLabel1: "Catalog",
    statValue1: "11 Categories",
    statLabel2: "Languages",
    statValue2: "English + বাংলা",
    desc: "Built a bilingual Fordeal-style e-commerce platform for Fashion Legacy with 11 shopping categories, variant-aware product pages, discount badges, tiered Dhaka delivery fees, phone-based order tracking, and 100% Cash-on-Delivery checkout.",
    overview:
      "Fashion Legacy is a Dhaka-based online destination for premium outfits, footwear, luxury watches, bags, electronics, and household lifestyle products. Believers Software designed and engineered a Fordeal-inspired Next.js storefront backed by a dedicated REST commerce API—pairing an app-like mobile experience (Home, Category, Flash Sale, Cart, Orders tab bar) with bilingual English/Bangla content, transparent BDT discount pricing, and a Cash-on-Delivery promise that Bangladeshi shoppers trust.",
    challenge: {
      title: "Delivering an App-Like Multi-Category Shopping Experience Optimized for COD Buyers",
      description:
        "Fashion Legacy competes with regional marketplaces on speed and trust. The storefront had to feel like a native shopping app, serve 11 very different product categories from one catalog system, and keep buyers confident enough to order high-ticket watches and electronics without any prepayment.",
      painPoints: [
        "Needed one product engine flexible enough for fashion sizes, watch styles, and general merchandise across 11 categories",
        "Buyers arriving from social campaigns on phones expect an app-like bottom-tab experience, quick-add cards, and zero learning curve",
        "Cash-on-Delivery conversions require visible trust signals—genuine-product guarantees, transparent delivery fees, and easy order status checks",
        "Bilingual households switch between English and Bangla, so category and product content had to serve both without separate sites",
      ],
    },
    solution: {
      title: "A Polished Bilingual Storefront Backed by a Dedicated Commerce API",
      description:
        "We engineered a crisp royal-gold storefront with a sticky category rail, quick-add product cards with live view counters, a variant-aware product page, tiered Dhaka delivery pricing, and a phone-based My Orders tracker—over a separated Next.js frontend and REST backend.",
      highlights: [
        "Sticky 11-category navigation rail (Hot Sale, Women, Shoes, Kids & Toys, Watches & Accessories, Home, Bags, Electronics, Men, Stationery, Automotive) with instant category switching",
        "Fordeal-style product cards pairing discount strike-through pricing in BDT, 'JUST IN' and '-% OFF' badges, quick-add buttons, and live view counts",
        "Variant-aware product detail page with thumbnail gallery, style & size selectors, quantity stepper, 'What's My Size?' helper, ratings, and sold-count proof",
        "Bilingual English/বাংলা switcher, BDT currency selector, tiered flat delivery engine (৳80 inside Dhaka 1-2 days, ৳120 outside 3-5 days), and 100% COD checkout",
      ],
    },
    keyFeatures: [
      {
        title: "Fordeal-Style Category Rail",
        description:
          "Hot Sale to Automotive—an 11-category sticky navigation system with flash-sale entry and instant filtering across the catalog.",
      },
      {
        title: "Quick-Add Product Cards",
        description:
          "One-tap add-to-cart cards with discount badges, live view counters, and BDT strike-through pricing built for social-ad impulse buyers.",
      },
      {
        title: "Variant-Aware Product Pages",
        description:
          "Thumbnail gallery, style and size variants, quantity stepper, size guide, ratings, SKU, and sold-count social proof on every product.",
      },
      {
        title: "Bilingual EN + বাংলা Experience",
        description:
          "Native language switcher with Bangla category names and currency handling, serving both English-first and Bangla-first shoppers.",
      },
      {
        title: "Phone-Based My Orders Tracking",
        description:
          "Account-free order lookup with live status refresh—COD buyers confirm progress without remembering a dashboard login.",
      },
      {
        title: "Tiered COD Delivery Engine",
        description:
          "Configurable shipping API with ৳80 inside-Dhaka (1-2 days) and ৳120 outside-Dhaka (3-5 days) fees plus a WhatsApp support channel.",
      },
    ],
    metrics: [
      {
        value: "11",
        label: "Shopping Categories",
        detail: "From Hot Sale & fashion to electronics & automotive",
      },
      {
        value: "EN + BN",
        label: "Bilingual Storefront",
        detail: "Full English & Bangla catalog experience",
      },
      {
        value: "৳80/৳120",
        label: "Tiered Delivery Fees",
        detail: "Dhaka 1-2 days & nationwide 3-5 days pricing",
      },
      {
        value: "100%",
        label: "Cash on Delivery",
        detail: "Zero-prepayment checkout with genuine-guarantee trust bar",
      },
    ],
    gallery: [
      {
        src: "/images/portfolio/fashion-legacy/cover.webp",
        caption:
          "Storefront with royal-gold brand identity, 11-category navigation rail & Hot Sale product grid",
        tag: "Storefront Hero",
      },
      {
        src: "/images/portfolio/fashion-legacy/screen-1.webp",
        caption:
          "Product detail page with thumbnail gallery, style & size variants, ratings, and BDT strike-through pricing",
        tag: "Product Page",
      },
      {
        src: "/images/portfolio/fashion-legacy/screen-2.webp",
        caption:
          "Account-free My Orders hub with live Refresh Status for Cash-on-Delivery buyers",
        tag: "Order Tracking",
      },
      {
        src: "/images/portfolio/fashion-legacy/mobile.webp",
        caption:
          "App-like mobile experience with quick-add cards and Home / Category / Flash Sale / Cart / Orders tab bar",
        tag: "Mobile Commerce",
      },
    ],
    techStack: [
      { name: "Next.js & React", role: "SSR Storefront & Routing" },
      { name: "React & TypeScript", role: "Cart, Variant & Checkout State" },
      { name: "Tailwind CSS", role: "Royal-Gold Responsive Design System" },
      { name: "REST Commerce API", role: "Products, Categories & Orders Backend" },
      { name: "Bilingual i18n UX", role: "English + Bangla Content Switching" },
      { name: "WhatsApp Support", role: "Direct Chat-to-Order Assistance" },
    ],
    deliverables: [
      "Fordeal-Style Storefront UI/UX Design",
      "Bilingual English & Bangla Catalog Experience",
      "Variant-Aware Product Detail & Quick-Add Flows",
      "Dedicated REST Commerce Backend Integration",
      "Phone-Based Order Tracking & COD Checkout",
      "App-Like Mobile Optimization & Launch Support",
    ],
    processSteps: [
      {
        phase: "01",
        title: "Catalog & Category Architecture",
        summary:
          "Mapped 11 product categories, variant models (style/size), and bilingual naming into a single commerce data model.",
      },
      {
        phase: "02",
        title: "Fordeal-Inspired Brand & UI Design",
        summary:
          "Crafted a royal-gold, crimson-crest visual identity with app-like navigation tuned for Bangladeshi mobile shoppers.",
      },
      {
        phase: "03",
        title: "Storefront & API Engineering",
        summary:
          "Built the Next.js storefront, quick-add cards, variant product pages, and integrated the products, shipping & orders APIs.",
      },
      {
        phase: "04",
        title: "COD Flow QA & Launch",
        summary:
          "Verified tiered delivery pricing, order tracking, bilingual switching, and mobile performance before go-live.",
      },
    ],
    keywords: [
      "Fashion Legacy Bangladesh",
      "Fordeal Style E-Commerce",
      "Bangladesh COD E-Commerce Website",
      "Bilingual Online Store Development",
      "Believers Software Portfolio",
    ],
  },
];

export function getAllProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS;
}

export function getFeaturedProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string, categorySlug: string, limit = 3): PortfolioProject[] {
  const others = PORTFOLIO_PROJECTS.filter((p) => p.slug !== currentSlug);
  const sameCategory = others.filter((p) => p.categorySlug === categorySlug);
  const featuredOthers = others.filter((p) => p.featured && p.categorySlug !== categorySlug);
  const remaining = others.filter((p) => !p.featured && p.categorySlug !== categorySlug);
  return [...sameCategory, ...featuredOthers, ...remaining].slice(0, limit);
}
