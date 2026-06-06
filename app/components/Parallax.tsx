"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll-linked parallax. Translates the element on Y as it crosses the
 * viewport, at a fraction of scroll speed (`distance` px of total travel).
 * rAF-throttled, transform-only, and fully disabled under reduced motion.
 */
export function Parallax({
  children,
  distance = 60,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  /** Total px of travel across the viewport. Negative moves with scroll. */
  distance?: number;
  className?: string;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // -1 (below) → 1 (above), 0 when centred
      const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
      el.style.setProperty("--py", `${(progress * distance).toFixed(2)}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [distance]);

  return (
    <Tag ref={ref} className={`parallax ${className}`}>
      {children}
    </Tag>
  );
}
