"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "components/shared/Container";
import ProjectCard from "components/portfolio/ProjectCard";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
} from "lib/portfolioData";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = PORTFOLIO_CATEGORIES.filter((cat) => {
    if (cat === "All") return true;
    return PORTFOLIO_PROJECTS.some((p) => p.categorySlug === cat);
  });

  const getCategoryCount = (slug: string) => {
    if (slug === "All") return PORTFOLIO_PROJECTS.length;
    return PORTFOLIO_PROJECTS.filter((p) => p.categorySlug === slug).length;
  };

  const filteredProjects =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.categorySlug === activeCategory);

  return (
    <section
      className="py-12 bg-gradient-to-b from-white via-slate-50/50 to-white relative z-10 overflow-hidden"
      id="portfolio"
    >
      {/* Background Ambient Glows */}
      <div className="hidden md:block absolute top-1/3 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="hidden md:block absolute bottom-10 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-bold tracking-widest text-primary uppercase mb-3 flex items-center gap-2">
              <span className="w-5 h-[2px] bg-primary" />
              Selected Case Studies
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[40px] font-saira font-bold text-slate-900 leading-tight">
              Recent projects across design, development &amp; growth.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <div className="hidden sm:flex items-center gap-2 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60">
              <span className="px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-mono font-bold shadow-sm flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                {PORTFOLIO_PROJECTS.length} Case Studies
              </span>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-primary text-white text-xs font-mono font-bold transition-colors shadow-sm"
            >
              <span>Explore All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8 sm:mb-12">
          {categories.map((cat) => {
            const count = getCategoryCount(cat);
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-mono font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/25 scale-[1.02]"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Showcase Grid */}
        <div
          data-portfolio-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
