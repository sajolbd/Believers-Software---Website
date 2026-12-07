"use client";

import { useState } from "react";
import ProjectCard from "components/portfolio/ProjectCard";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
} from "lib/portfolioData";

interface PortfolioGridClientProps {
  /** Passed through to each ProjectCard ("case-study" shows both links, "project" shows only Live Link). */
  cardVariant?: "case-study" | "project";
}

export default function PortfolioGridClient({
  cardVariant = "case-study",
}: PortfolioGridClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const visibleCategories = PORTFOLIO_CATEGORIES.filter((cat) => {
    if (cat === "All") return true;
    return PORTFOLIO_PROJECTS.some((p) => p.categorySlug === cat);
  });

  const getCount = (cat: string) => {
    if (cat === "All") return PORTFOLIO_PROJECTS.length;
    return PORTFOLIO_PROJECTS.filter((p) => p.categorySlug === cat).length;
  };

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.categorySlug === activeCategory);

  return (
    <div>
      {/* Filter Controls */}
      <div className="flex flex-wrap gap-2 mb-10">
        {visibleCategories.map((cat) => {
          const count = getCount(cat);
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

      {/* Grid */}
      <div
        data-portfolio-grid
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
      >
        {filtered.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            variant={cardVariant}
          />
        ))}
      </div>
    </div>
  );
}
