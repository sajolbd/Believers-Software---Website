"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import type { PortfolioGalleryItem } from "lib/portfolioData";

interface CaseStudyMediaShowcaseProps {
  title: string;
  liveUrl?: string;
  coverImage: string;
  mobileImage?: string;
  demoVideo?: string;
  gallery: PortfolioGalleryItem[];
}

export function HeroMediaStage({
  title,
  liveUrl,
  coverImage,
  mobileImage,
  demoVideo,
}: Omit<CaseStudyMediaShowcaseProps, "gallery">) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [viewMode, setViewMode] = useState<"video" | "desktop" | "mobile">(
    demoVideo ? "video" : "desktop"
  );
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (viewMode !== "video" || !demoVideo) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setIsPlaying(false);
      return;
    }
    const vid = videoRef.current;
    if (!vid) return;
    vid
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [viewMode, demoVideo]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const restartVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    vid
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const displayHost = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : "believerssoftware.com/case-study";

  return (
    <div className="space-y-4">
      {/* Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Preview mode"
          className="inline-flex items-center gap-1.5 p-1 rounded-full bg-slate-900/5 border border-slate-200/80"
        >
          {demoVideo && (
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "video"}
              onClick={() => setViewMode("video")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === "video"
                  ? "bg-primary text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Play className="w-3 h-3 fill-current" />
              Animated Walkthrough
            </button>
          )}
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "desktop"}
            onClick={() => setViewMode("desktop")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              viewMode === "desktop"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Desktop View
          </button>
          {mobileImage && (
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "mobile"}
              onClick={() => setViewMode("mobile")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === "mobile"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Mobile Preview
            </button>
          )}
        </div>

        {demoVideo && viewMode === "video" && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-mono font-bold text-slate-700 hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 fill-current" /> Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={restartVideo}
              className="p-1.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary transition-colors cursor-pointer"
              aria-label="Replay showcase video"
              title="Replay"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Browser Mockup Frame */}
      <div className="rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-950 shadow-2xl shadow-slate-900/15">
        {/* Browser Chrome Bar */}
        <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/90" />
            <span className="w-3 h-3 rounded-full bg-amber-400/90" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
          </div>

          <div className="flex-1 max-w-md mx-auto">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 text-[11px] font-mono text-slate-300 hover:text-white hover:border-primary/60 transition-colors truncate"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="truncate">{displayHost}</span>
                <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
              </a>
            ) : (
              <div className="flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-slate-800/90 border border-slate-700/80 text-[11px] font-mono text-slate-300 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span className="truncate">{displayHost}</span>
              </div>
            )}
          </div>

          {demoVideo && viewMode === "video" ? (
            <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
              <Sparkles className="w-3 h-3 text-primary" />
              <span>30fps HD</span>
            </div>
          ) : (
            <div className="hidden sm:block w-16" />
          )}
        </div>

        {/* Viewport Content */}
        {viewMode === "mobile" && mobileImage ? (
          <div className="relative py-10 px-4 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 flex flex-col items-center justify-center">
            <div className="w-[290px] sm:w-[320px] rounded-[42px] p-3 bg-slate-800 border-4 border-slate-700 shadow-2xl">
              <div className="w-24 h-5 bg-slate-950 rounded-full mx-auto mb-2.5" />
              <div className="relative aspect-[390/844] rounded-[30px] overflow-hidden bg-white">
                <Image
                  src={mobileImage}
                  alt={`${title} mobile responsive interface`}
                  fill
                  className="object-cover object-top"
                  sizes="320px"
                />
              </div>
            </div>
            <p className="mt-5 text-xs font-mono text-slate-400">
              Genuine 390×844 mobile viewport capture
            </p>
          </div>
        ) : viewMode === "video" && demoVideo ? (
          <div className="relative aspect-video bg-slate-950">
            <video
              ref={videoRef}
              src={demoVideo}
              poster={coverImage}
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          </div>
        ) : (
          <div className="relative aspect-[16/10] bg-slate-950">
            <Image
              src={coverImage}
              alt={title}
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 1200px"
            />
          </div>
        )}
      </div>
    </div>
  );
}

interface GalleryProps {
  title: string;
  gallery: PortfolioGalleryItem[];
  mobileImage?: string;
}

export function CaseStudyScreenshotGallery({
  title,
  gallery,
  mobileImage,
}: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + gallery.length) % gallery.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus();
    };
  }, [activeIndex, gallery.length]);

  if (!gallery.length) return null;

  const lightbox = (
    <AnimatePresence>
      {activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot gallery preview`}
          className="fixed inset-0 z-[9999] bg-slate-950/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full bg-primary/20 text-primary text-[10px] font-mono font-bold uppercase tracking-wider shrink-0">
                  {gallery[activeIndex].tag}
                </span>
                <span className="text-xs sm:text-sm text-slate-200 truncate">
                  {gallery[activeIndex].caption}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-mono text-slate-400">
                  {activeIndex + 1} / {gallery.length}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="p-2 rounded-full bg-slate-800 text-slate-300 hover:bg-primary hover:text-white focus-visible:ring-2 focus-visible:ring-primary transition-colors cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] max-h-[75vh] w-full bg-black">
              <Image
                src={gallery[activeIndex].src}
                alt={gallery[activeIndex].caption}
                fill
                className="object-contain"
                sizes="95vw"
              />

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + gallery.length) % gallery.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/85 border border-white/15 text-white hover:bg-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % gallery.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/85 border border-white/15 text-white hover:bg-primary focus-visible:ring-2 focus-visible:ring-primary transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {gallery.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={(e) => {
              openerRef.current = e.currentTarget;
              setActiveIndex(idx);
            }}
            className={`group text-left rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-sm hover:shadow-xl hover:border-primary/35 focus-visible:ring-2 focus-visible:ring-primary transition-all duration-300 cursor-pointer flex flex-col ${
              idx === 0 && gallery.length % 2 === 1 ? "md:col-span-2" : ""
            }`}
          >
            <div
              className={`relative w-full overflow-hidden bg-slate-900 ${
                idx === 0 && gallery.length % 2 === 1
                  ? "aspect-[16/9]"
                  : "aspect-[16/10]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/25 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-200 px-3.5 py-2 rounded-full bg-white/95 text-slate-900 text-xs font-saira font-bold shadow-lg inline-flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-primary" />
                  Inspect Fullscreen
                </span>
              </div>
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-[10px] font-mono font-bold uppercase tracking-wider text-white border border-white/15">
                {item.tag}
              </span>
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                {item.caption}
              </p>
              <span className="text-[11px] font-mono font-bold text-slate-500 shrink-0">
                0{idx + 1}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Responsive Mobile Spotlight Card */}
      {mobileImage && (
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-white overflow-hidden relative">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="lg:col-span-7 relative z-10 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-[11px] font-mono font-bold uppercase tracking-widest text-primary">
              <Smartphone className="w-3.5 h-3.5" />
              Mobile-First Engineering
            </span>
            <h3 className="text-2xl sm:text-3xl font-saira font-bold leading-tight">
              Responsive Craft Across Every Screen Size
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              Over 70% of real customer sessions begin on a smartphone. Every touch target, navigation drawer, form control, and call-to-action on {title} was engineered for thumb-friendly speed on iOS and Android browsers.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-md">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base font-saira font-bold text-white">390px+</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">Fluid Grid</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base font-saira font-bold text-emerald-400">Fast</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">4G Ready</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <div className="text-base font-saira font-bold text-primary">1-Tap</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">Actions</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center relative z-10">
            <div className="w-[230px] sm:w-[255px] rounded-[38px] p-2.5 bg-slate-800 border-[3px] border-slate-700 shadow-2xl">
              <div className="w-20 h-4 bg-slate-950 rounded-full mx-auto mb-2" />
              <div className="relative aspect-[390/844] rounded-[26px] overflow-hidden bg-white">
                <Image
                  src={mobileImage}
                  alt={`${title} mobile screen`}
                  fill
                  className="object-cover object-top"
                  sizes="260px"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {isMounted && createPortal(lightbox, document.body)}
    </div>
  );
}
