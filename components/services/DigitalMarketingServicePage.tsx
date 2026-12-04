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
  Search,
  MousePointerClick,
  Share2,
  Megaphone,
  PenTool,
  Mail,
  TrendingUp,
  BarChart3,
  Target,
  Users,
  Eye,
  Layers,
  Repeat,
  Lightbulb,
  ShoppingCart,
  Send,
  Newspaper,
  DollarSign,
  Activity,
  ListChecks,
  Compass,
  Globe,
  ShieldCheck,
  Unlock,
  Sliders,
  Briefcase,
  Gauge,
  FileText,
  Rocket,
  ClipboardCheck,
} from "lucide-react";

const heroChips = ["SEO", "Google Ads", "Social Media", "Content", "Email"];

const heroStats = [
  { value: "+140%", label: "Organic traffic in 6 months" },
  { value: "95+", label: "Core Web Vitals" },
  { value: "1 day", label: "Quote response" },
  { value: "5.0★", label: "Client rating" },
  { value: "100%", label: "Ownership of your accounts" },
  { value: "0", label: "Lock-in contracts" },
];

const trustPoints = [
  "Free marketing plan, no obligation",
  "Honest, transparent reporting",
  "Channels matched to your budget",
  "Month-to-month, no lock-in",
];

const heroSteps = [
  {
    title: "1. Free plan",
    desc: "We review your goals and current marketing.",
  },
  {
    title: "2. Clear roadmap",
    desc: "Channels, budget and quote in 1 day.",
  },
  {
    title: "3. Launch, optimize, report",
    desc: "Campaigns improved weekly, reported monthly.",
  },
];

const planChecklist = [
  {
    label: "Channel review:",
    text: "what is working and what is wasting budget",
  },
  {
    label: "Competitor snapshot:",
    text: "where competitors are winning attention",
  },
  {
    label: "Priority channels:",
    text: "SEO, ads, social, email or a mix, matched to your goals",
  },
  {
    label: "Budget guidance:",
    text: "a realistic starting range and expected timeline",
  },
  {
    label: "Quick wins:",
    text: "changes you can make in the first 30 days",
  },
];

const needOptions = [
  "Full digital marketing strategy",
  "SEO",
  "Google / social ads",
  "Social media marketing",
  "Content and email marketing",
];

const budgetOptions = [
  "Not sure yet",
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000+",
];

const marketingServices = [
  {
    title: "SEO services",
    desc: "Technical, on-page, local and content SEO that builds steady organic traffic.",
    icon: <Search className="w-5 h-5 text-primary" />,
  },
  {
    title: "Paid advertising (PPC)",
    desc: "Google Ads and search campaigns that put you in front of people ready to buy.",
    icon: <MousePointerClick className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Social media marketing",
    desc: "Content and community management on the platforms your customers use.",
    icon: <Share2 className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Social media advertising",
    desc: "Targeted Facebook, Instagram and LinkedIn campaigns built for leads or sales.",
    icon: <Megaphone className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Content marketing",
    desc: "Articles, guides and landing pages that attract and convert your audience.",
    icon: <PenTool className="w-5 h-5 text-rose-500" />,
  },
  {
    title: "Email marketing",
    desc: "Newsletters, automations and nurture flows that bring customers back.",
    icon: <Mail className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Conversion optimization",
    desc: "Landing page and funnel improvements so more visitors become enquiries.",
    icon: <TrendingUp className="w-5 h-5 text-blue-500" />,
  },
  {
    title: "Analytics & reporting",
    desc: "Tracking set up properly, with dashboards that show what is paying back.",
    icon: <BarChart3 className="w-5 h-5 text-purple-500" />,
  },
];

const strategyCards = [
  {
    title: "Goals and numbers",
    desc: "Target leads, sales, cost per lead and the value of a customer.",
    icon: <Target className="w-5 h-5 text-primary" />,
  },
  {
    title: "Audience research",
    desc: "Who buys, what they search for and where they spend time online.",
    icon: <Users className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Competitor analysis",
    desc: "What competitors do well and where the gaps are.",
    icon: <Eye className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Channel mix",
    desc: "The few channels worth your budget, and the ones to skip for now.",
    icon: <Layers className="w-5 h-5 text-amber-500" />,
  },
];

const searchPaidCards = [
  {
    title: "Search ads",
    desc: "Keyword-targeted Google Ads with tight ad groups, negative keywords and clear landing pages.",
    icon: <MousePointerClick className="w-5 h-5 text-primary" />,
  },
  {
    title: "Remarketing",
    desc: "Reach visitors who left without enquiring and bring them back.",
    icon: <Repeat className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "SEO",
    desc: "Technical and content work that grows free, long-term traffic.",
    icon: <Search className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Shared learnings",
    desc: "Ad data shows which keywords convert, informing your SEO content.",
    icon: <Lightbulb className="w-5 h-5 text-amber-500" />,
  },
];

const socialContentChecklist = [
  {
    label: "Content strategy:",
    text: "topics tied to real customer questions and search demand",
  },
  {
    label: "Social calendar:",
    text: "consistent posting across the right platforms",
  },
  {
    label: "Creative:",
    text: "graphics, short copy and ad creative aligned to your brand",
  },
  {
    label: "Community:",
    text: "replying to comments and messages promptly",
  },
  {
    label: "Repurposing:",
    text: "turning one article into posts, emails and ad copy",
  },
];

const emailCards = [
  {
    title: "Welcome flows",
    desc: "Introduce your brand and guide new subscribers to a first purchase.",
    icon: <Send className="w-5 h-5 text-primary" />,
  },
  {
    title: "Abandoned cart",
    desc: "Recover sales from shoppers who left before checkout.",
    icon: <ShoppingCart className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Nurture sequences",
    desc: "Move leads from interest to enquiry with useful, timely emails.",
    icon: <Mail className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Newsletters",
    desc: "Regular updates that keep customers engaged and coming back.",
    icon: <Newspaper className="w-5 h-5 text-indigo-500" />,
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery",
    desc: "Goals, audience, current results and tracking review.",
  },
  {
    num: "02",
    title: "Strategy",
    desc: "Channel mix, budget, timeline and success metrics.",
  },
  {
    num: "03",
    title: "Launch",
    desc: "Campaigns, content and tracking go live.",
  },
  {
    num: "04",
    title: "Optimize",
    desc: "Weekly improvements based on real data.",
  },
  {
    num: "05",
    title: "Report & scale",
    desc: "Monthly reporting and more budget on what works.",
  },
];

const reportingCards = [
  {
    title: "Leads and sales",
    desc: "The outcomes that matter, by channel.",
    icon: <Target className="w-5 h-5 text-primary" />,
  },
  {
    title: "Cost per lead",
    desc: "What each enquiry or customer actually costs.",
    icon: <DollarSign className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Traffic and rankings",
    desc: "Organic, paid and social visits over time.",
    icon: <TrendingUp className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Campaign performance",
    desc: "Clicks, conversions and spend per campaign.",
    icon: <Activity className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Work completed",
    desc: "What we did this month and why.",
    icon: <ListChecks className="w-5 h-5 text-amber-500" />,
  },
  {
    title: "Next steps",
    desc: "Clear priorities for the following month.",
    icon: <Compass className="w-5 h-5 text-rose-500" />,
  },
];

const whyUsCards = [
  {
    title: "Website and marketing together",
    desc: "We design and build the site, so landing pages and tracking are never the weak link.",
    icon: <Globe className="w-5 h-5 text-primary" />,
  },
  {
    title: "Honest reporting",
    desc: "You see real numbers, including what did not work.",
    icon: <ShieldCheck className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "No lock-in",
    desc: "Month-to-month retainers and full ownership of your accounts and content.",
    icon: <Unlock className="w-5 h-5 text-indigo-500" />,
  },
  {
    title: "Channels chosen for you",
    desc: "We recommend what fits your goals and budget, not what we sell most.",
    icon: <Sliders className="w-5 h-5 text-amber-500" />,
  },
];

const resultItems = [
  {
    image: "/images/services/marketing/dm-result-local.webp",
    alt: "Digital marketing results for a local service business",
    title: "Local service business",
    desc: "Restructured site moved from page three to page one, with +140% organic traffic in 6 months.",
  },
  {
    image: "/images/services/marketing/dm-result-ecommerce.webp",
    alt: "Digital marketing results for an e-commerce store",
    title: "WooCommerce store",
    desc: "Plugin-heavy store rebuilt on a lean theme. Pages are 62% faster, helping ads and checkout.",
  },
  {
    image: "/images/services/marketing/dm-result-saas.webp",
    alt: "Digital marketing results for a SaaS website",
    title: "SaaS website",
    desc: "Rebuilt in Next.js with a clean funnel. Load time now under 1.5 seconds.",
  },
];

const pricingFactors = [
  {
    title: "Channels",
    desc: "More channels mean more work and more management.",
    icon: <Layers className="w-5 h-5 text-primary" />,
  },
  {
    title: "Ad spend",
    desc: "Paid media budget is separate from our management fee.",
    icon: <DollarSign className="w-5 h-5 text-emerald-500" />,
  },
  {
    title: "Content volume",
    desc: "How much writing, design and video is needed.",
    icon: <FileText className="w-5 h-5 text-[#3FC7B0]" />,
  },
  {
    title: "Competition",
    desc: "Crowded markets need more investment to stand out.",
    icon: <Gauge className="w-5 h-5 text-indigo-500" />,
  },
];

const industryTags = [
  "E-commerce & Retail",
  "SaaS & Startups",
  "Local Services",
  "Healthcare & Clinics",
  "Professional Services",
  "Education",
  "Real Estate",
  "Hospitality & Travel",
];

const toolTags = [
  "Google Ads",
  "Meta Ads",
  "LinkedIn Ads",
  "Google Analytics 4",
  "Search Console",
  "Email platforms",
];

const engagementModels = [
  {
    title: "Marketing Strategy",
    desc: "A one-time plan with channels, budget and roadmap you can run or hand to us.",
    icon: <ClipboardCheck className="w-6 h-6 text-primary" />,
    featured: false,
  },
  {
    title: "Monthly Retainer",
    desc: "Ongoing management across your chosen channels with monthly reporting. Month-to-month.",
    icon: <Repeat className="w-6 h-6 text-primary" />,
    featured: true,
  },
  {
    title: "Website + Marketing",
    desc: "New site built conversion-ready, then grown with a marketing retainer.",
    icon: <Rocket className="w-6 h-6 text-[#3FC7B0]" />,
    featured: false,
  },
];

const faqs = [
  {
    q: "What are digital marketing services?",
    a: "Digital marketing services help a business attract customers online. They typically include SEO, paid ads, social media, content, email marketing and reporting.",
  },
  {
    q: "What does a digital marketing company do?",
    a: "A digital marketing company plans your strategy, runs campaigns across the right channels, builds content, tracks results and improves performance over time.",
  },
  {
    q: "How much do digital marketing services cost?",
    a: "It depends on channels, goals and competition. Paid ad spend is separate from our fee. We quote after a free consultation.",
  },
  {
    q: "How long before I see results?",
    a: "Paid ads can generate leads within weeks. SEO and content marketing usually take several months to build momentum.",
  },
  {
    q: "Which digital marketing channel is best for my business?",
    a: "It depends on your customers and goals. Local businesses often start with local SEO and search ads, while e-commerce may combine ads, email and SEO.",
  },
  {
    q: "Do you guarantee results?",
    a: "No. We commit to the right work, honest reporting and constant optimization, but no company can honestly guarantee specific rankings or sales.",
  },
  {
    q: "Do I own my ad accounts and content?",
    a: "Yes. Your ad accounts, analytics, website and content stay in your name. There is no lock-in.",
  },
  {
    q: "Can you build or fix my website too?",
    a: "Yes. We design and develop websites, so we can improve landing pages, speed and tracking as part of your marketing.",
  },
];

export default function DigitalMarketingServicePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [need, setNeed] = useState(needOptions[0]);
  const [budget, setBudget] = useState(budgetOptions[0]);
  const [goals, setGoals] = useState("");
  const [status, setStatus] = useState<{
    type: "error" | "success";
    name?: string;
    waHref?: string;
    message?: string;
  } | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  const handlePlanSubmit = () => {
    const n = fullName.trim();
    const e = email.trim();
    const u = websiteUrl.trim();
    const p = phone.trim();
    const m = goals.trim();

    if (!n || !/^\S+@\S+\.\S+$/.test(e) || !u) {
      setStatus({
        type: "error",
        message: "Please enter your name, a valid email and your website URL.",
      });
      return;
    }

    const body = `Name: ${n}\nEmail: ${e}\nPhone: ${p}\nWebsite: ${u}\nNeed: ${need}\nBudget: ${budget}\nGoals: ${m}`;
    const safeName = n.replace(/[<>&]/g, "");
    const waHref = `https://wa.me/8801716878931?text=${encodeURIComponent(
      `Marketing plan request\n${body}`
    )}`;

    setStatus({
      type: "success",
      name: safeName,
      waHref,
    });

    window.location.href = `mailto:hello@believerssoftware.com?subject=${encodeURIComponent(
      "Free Digital Marketing Plan Request"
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
                <span>Service · Digital Marketing Services</span>
              </div>

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-saira font-bold text-white leading-[1.14] tracking-tight mb-5">
                Digital Marketing Services From a Digital Marketing Company Built Around Your Goals
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-7">
                Our digital marketing service combines SEO, paid ads, social media, content and email into one plan, tracked against leads and revenue. No lock-in and no vanity metrics.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-6">
                <a
                  href="#plan"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 transition-all"
                >
                  <span>Get a Free Marketing Plan</span>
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
                    src="/images/services/marketing/hero-digital-marketing.webp"
                    width={840}
                    height={640}
                    alt="Digital marketing company team planning campaigns"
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

      {/* ================= SECTION 1: FREE MARKETING PLAN ================= */}
      <section
        id="plan"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 relative scroll-mt-24"
      >
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
                <span className="w-5 h-[2px] bg-primary" />
                Free Marketing Plan
              </div>
              <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
                Get Your Free Digital Marketing Plan
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                Tell us about your business and goals. Our digital marketing company will review your current marketing and send a clear plan showing where to focus first.
              </p>

              <ul className="space-y-3.5 mb-6">
                {planChecklist.map((item) => (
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

            {/* Interactive Marketing Plan Request Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-orange-500 to-[#3FC7B0]" />
                <h3 className="text-xl sm:text-2xl font-saira font-bold text-slate-900 mb-5">
                  Request your marketing plan
                </h3>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="dm-plan-name"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="dm-plan-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="dm-plan-email"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="dm-plan-email"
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
                        htmlFor="dm-plan-phone"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="dm-plan-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="dm-plan-url"
                        className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Website URL *
                      </label>
                      <input
                        id="dm-plan-url"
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
                      htmlFor="dm-plan-need"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      What do you need most?
                    </label>
                    <select
                      id="dm-plan-need"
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
                      htmlFor="dm-plan-budget"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Monthly marketing budget
                    </label>
                    <select
                      id="dm-plan-budget"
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
                      htmlFor="dm-plan-goals"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Tell us about your goals
                    </label>
                    <textarea
                      id="dm-plan-goals"
                      rows={3}
                      placeholder="More leads, online sales, brand awareness..."
                      value={goals}
                      onChange={(e) => setGoals(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-y"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handlePlanSubmit}
                    className="w-full py-3.5 px-6 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25 cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Get My Free Marketing Plan</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-slate-500">
                    Your details are used only to prepare your plan.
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
              What Our Digital Marketing Services Include
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <p>
                Digital marketing is how a business gets found, trusted and chosen online. It covers search, paid ads, social media, content and email, all working toward one outcome: more of the right customers.
              </p>
              <p>
                As a digital marketing company, we do not sell channels in isolation. Our digital marketing services start with your goals and numbers, pick the channels most likely to pay back, and measure everything against leads and revenue.
              </p>
              <p>
                Because we also design and build websites, we can fix the landing pages and tracking that decide whether your marketing converts.
              </p>
            </div>
            <div className="lg:col-span-5">
              <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2">
                <div className="rounded-2xl overflow-hidden">
                  <Image
                    src="/images/services/marketing/digital-marketing-overview.webp"
                    width={600}
                    height={480}
                    alt="Digital marketing company reviewing campaign performance"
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
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Services
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Our Digital Marketing Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {marketingServices.map((svc) => (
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

      {/* ================= SECTION 4: STRATEGY ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Strategy
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              Digital Marketing Strategy: Start With Goals, Not Channels
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              The most expensive marketing mistake is spending before you know what success looks like. Every engagement starts with a clear strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {strategyCards.map((card) => (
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

      {/* ================= SECTION 5: SEARCH & PAID ================= */}
      <section
        id="ppc"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div id="google-ads" className="scroll-mt-24" />
          <div id="meta-ads" className="scroll-mt-24" />
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Search &amp; Paid
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              SEO and PPC: Organic Growth Plus Fast Results
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              SEO and paid ads work best together. Paid campaigns bring qualified visitors now while SEO builds lasting visibility that costs less per visit over time.
            </p>
          </div>

          <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-900 shadow-xl shadow-slate-200/50 p-2 mb-8">
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/images/services/marketing/ppc-seo-banner.webp"
                width={1200}
                height={480}
                alt="SEO and Google Ads campaign results for a digital marketing company"
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
            </div>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {searchPaidCards.map((card) => (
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
                Not sure which channel fits your budget?
              </h3>
              <p className="text-sm text-slate-300">
                Get a free plan with a recommended channel mix.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#plan"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Marketing Plan</span>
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

      {/* ================= SECTION 6: SOCIAL & CONTENT ================= */}
      <section
        id="smm"
        className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div id="content" className="scroll-mt-24" />
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Social &amp; Content
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-4">
              Social Media and Content Marketing That Builds Demand
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Social and content marketing earn attention before people are ready to buy, so you are already trusted when they are.
            </p>
          </div>

          <figure className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50 p-2 mb-8">
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/images/services/marketing/social-content-banner.webp"
                width={1200}
                height={480}
                alt="Social media marketing and content calendar"
                loading="lazy"
                className="w-full h-auto object-cover block"
              />
            </div>
          </figure>

          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
            <ul className="space-y-4">
              {socialContentChecklist.map((item) => (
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

      {/* ================= SECTION 7: EMAIL & RETENTION ================= */}
      <section
        id="email"
        className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100 scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Email &amp; Retention
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              Email Marketing: Turn One-Time Buyers Into Regulars
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              It costs far less to sell to an existing customer than to find a new one. Email keeps you in touch without paying for every click.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {emailCards.map((card) => (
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

      {/* ================= SECTION 8: OUR PROCESS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Our Process
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              How Our Digital Marketing Company Works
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
                Ready to start with a plan?
              </h3>
              <p className="text-sm text-slate-300">
                Book a free consultation and get a clear roadmap upfront.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#plan"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Marketing Plan</span>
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

      {/* ================= SECTION 9: REPORTING ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Reporting
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              What You See Every Month
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {reportingCards.map((card) => (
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

      {/* ================= SECTION 10: WHY US ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Why Us
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Why Choose Believers Software as Your Digital Marketing Company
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

      {/* ================= SECTION 11: RESULTS ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Results
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Recent Digital Marketing Results
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resultItems.map((item) => (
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
                Want results like these?
              </h3>
              <p className="text-sm text-slate-300">
                Tell us about your business and goals.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <a
                href="#plan"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-md"
              >
                <span>Get a Free Marketing Plan</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-saira font-bold text-sm border border-white/25 bg-white/5 hover:bg-white/10 text-white transition-all"
              >
                <Briefcase className="w-4 h-4 text-primary" />
                <span>View Portfolio</span>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= SECTION 12: PRICING ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/80 via-[#FCFDFD] to-slate-50/80 border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Pricing
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight mb-3">
              What Affects the Cost of Digital Marketing Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              We quote after understanding your goals. The main factors:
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
            Marketing takes time to compound. Paid ads can bring leads within weeks, while SEO and content usually take several months. We do not promise fixed results or dates.
          </p>
        </Container>
      </section>

      {/* ================= SECTION 13: INDUSTRIES ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Industries
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Digital Marketing for Businesses Like Yours
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2.5">
              {industryTags.map((tag) => (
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

      {/* ================= SECTION 14: ENGAGEMENT MODELS ================= */}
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

      {/* ================= SECTION 15: FAQ ================= */}
      <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-slate-100">
        <Container>
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              FAQ
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-[1.18] tracking-tight">
              Digital Marketing Services FAQs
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

      {/* ================= SECTION 16: FINAL CTA ================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0f172a] via-[#131d36] to-[#0b1224] text-white relative overflow-hidden">
        <div className="hidden md:block absolute top-[-20%] right-[10%] w-[420px] h-[420px] rounded-full bg-primary/20 blur-[110px] pointer-events-none" />
        <div className="hidden md:block absolute bottom-[-20%] left-[10%] w-[380px] h-[380px] rounded-full bg-[#3FC7B0]/15 blur-[110px] pointer-events-none" />

        <Container className="relative z-10 text-center max-w-3xl">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-saira font-bold text-white leading-[1.18] tracking-tight mb-4">
            Ready to Grow With a Digital Marketing Company You Can Trust?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
            Get a free marketing plan. No obligation, and we reply within 1 business day.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#plan"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl font-saira font-bold text-sm btn-slide-primary shadow-lg shadow-primary/25"
            >
              <span>Get a Free Marketing Plan</span>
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
            hello@believerssoftware.com · House No 1787, Merul Badda, Dhaka 1212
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
