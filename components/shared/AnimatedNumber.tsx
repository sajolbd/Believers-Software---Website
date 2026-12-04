"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedNumberProps {
  end: number;
  start?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedNumber({
  end,
  start = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1600,
  className = "",
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState<string>(() =>
    `${prefix}${end.toFixed(decimals)}${suffix}`
  );
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(`${prefix}${end.toFixed(decimals)}${suffix}`);
      return;
    }

    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const startTime = performance.now();
      const from = start;
      const to = end;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = from + (to - from) * eased;
        setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setDisplay(`${prefix}${to.toFixed(decimals)}${suffix}`);
        }
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, start, decimals, prefix, suffix, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}

/**
 * Animates numeric values inside any short metric string (e.g. "95+", "+140%", "5.0★", "1 day", "99.9%", "0", "+62% faster")
 * while keeping non-numeric text (e.g. "Free") 100% unchanged.
 */
export function AnimatedStatText({
  text,
  duration = 1600,
  className = "",
}: {
  text: string;
  duration?: number;
  className?: string;
}) {
  // Split string into numeric and non-numeric tokens
  const parts = text.split(/(\d+(?:\.\d+)?)/g);
  const hasNumber = parts.some((p) => /^\d+(?:\.\d+)?$/.test(p));

  if (!hasNumber) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (/^\d+(?:\.\d+)?$/.test(part)) {
          const num = parseFloat(part);
          const decimals = part.includes(".") ? part.split(".")[1].length : 0;
          // If the target is 0 (e.g. "0 Lock-in contracts"), animate cleanly down from 12 -> 0
          const start = num === 0 ? 12 : 0;
          return (
            <AnimatedNumber
              key={idx}
              start={start}
              end={num}
              decimals={decimals}
              duration={duration}
            />
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </span>
  );
}
