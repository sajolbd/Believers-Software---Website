"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, TrendingUp } from "lucide-react";
import { AnimatedStatText } from "components/shared/AnimatedNumber";
import type { PortfolioProject } from "lib/portfolioData";

interface ProjectCardProps {
  project: PortfolioProject;
  /**
   * "case-study" (default): shows both "Case Study" and "Live Link" actions.
   * "project": shows only a single "Live Link" button.
   */
  variant?: "case-study" | "project";
}

export default function ProjectCard({ project, variant = "case-study" }: ProjectCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [videoMounted, setVideoMounted] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (project.demoVideo && !videoMounted) {
      setVideoMounted(true);
    }
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <article
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/35 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
    >
      {/* Project Media Preview */}
      <Link
        href={`/portfolio/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="block h-52 sm:h-56 relative overflow-hidden bg-slate-950"
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className={`object-cover object-top transition-all duration-700 ease-out ${
            isHovered && project.demoVideo
              ? "opacity-0 scale-105"
              : "opacity-100 group-hover:scale-105"
          }`}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {project.demoVideo && videoMounted && (
          <video
            ref={videoRef}
            src={project.demoVideo}
            poster={project.coverImage}
            autoPlay={isHovered}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-black/15 pointer-events-none" />

        {/* Top Right Action Icon */}
        <div className="absolute top-3 right-3 z-10">
          <span className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-md text-slate-900 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg">
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </span>
        </div>

        {/* Bottom Right Live Badge */}
        {project.liveUrl && (
          <div className="absolute bottom-3 right-3 z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-500/90 text-white shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Live Site
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 mb-2">
            <span>{project.client}</span>
            <span>{project.year}</span>
          </div>

          <h3 className="text-lg font-saira font-bold text-slate-900 mb-2.5 group-hover:text-primary transition-colors duration-300 leading-snug">
            <Link
              href={`/portfolio/${project.slug}`}
              className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {project.title}
            </Link>
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
            {project.desc}
          </p>
        </div>

        <div className="mt-auto space-y-3.5">
          {/* Key Metrics */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
            <div className="bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 group-hover:border-primary/15 transition-colors">
              <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider mb-0.5">
                {project.statLabel1}
              </span>
              <strong className="text-slate-900 text-[11px] sm:text-xs font-bold font-saira flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-emerald-500 shrink-0" />
                <AnimatedStatText text={project.statValue1} />
              </strong>
            </div>

            <div className="bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 group-hover:border-primary/15 transition-colors">
              <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-wider mb-0.5">
                {project.statLabel2}
              </span>
              <strong className="text-primary text-[11px] sm:text-xs font-bold font-saira">
                <AnimatedStatText text={project.statValue2} />
              </strong>
            </div>
          </div>

          {/* Card Footer Actions */}
          {variant === "project" ? (
            <div className="pt-1">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.shortTitle} live website (opens in new tab)`}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-full bg-slate-900 hover:bg-primary text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span>Live Link</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 pt-1">
              <Link
                href={`/portfolio/${project.slug}`}
                tabIndex={-1}
                className="inline-flex items-center gap-1.5 text-xs font-saira font-bold text-slate-900 hover:text-primary transition-colors"
              >
                <span>Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.shortTitle} live website (opens in new tab)`}
                  className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-slate-600 hover:text-primary rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                >
                  <span>Live Link</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
