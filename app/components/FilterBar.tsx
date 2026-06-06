"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type FilterItem = { id: string; label: string };

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

/**
 * Horizontally scrollable filter rail with an arrow at each end.
 * - arrows scroll the rail (smoothly, or instantly under reduced motion) and
 *   fade + disable when that end is reached;
 * - mouse drag-to-scroll (touch uses native momentum scrolling);
 * - the active chip is brass and auto-scrolls into view when it changes;
 * - keyboard: Arrow/Home/End move focus between chips, Enter/Space selects;
 * - both ends fade (chips slip under the arrows) via a CSS mask.
 */
export function FilterBar({
  items,
  activeId,
  onSelect,
  ariaLabel,
}: {
  items: FilterItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useRef(false);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const updateEdges = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [updateEdges, items.length]);

  // Eased scroll — custom easing (no bounce), timer-driven so it runs anywhere,
  // instant under reduced motion.
  const anim = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animateTo = useCallback((to: number) => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(0, Math.min(max, to));
    if (reduce.current) {
      el.scrollLeft = target;
      return;
    }
    if (anim.current) clearTimeout(anim.current);
    const start = el.scrollLeft;
    const change = target - start;
    if (Math.abs(change) < 1) return;
    const dur = 420;
    const t0 = Date.now();
    const ease = (x: number) => 1 - Math.pow(1 - x, 3); // easeOutCubic
    const step = () => {
      const p = Math.min(1, (Date.now() - t0) / dur);
      el.scrollLeft = start + change * ease(p);
      if (p < 1) anim.current = setTimeout(step, 16);
    };
    step();
  }, []);

  // Centre the active chip in the rail (without scrolling the page).
  useEffect(() => {
    const el = railRef.current;
    const chip = chipRefs.current[items.findIndex((i) => i.id === activeId)];
    if (!el || !chip) return;
    animateTo(chip.offsetLeft - (el.clientWidth - chip.clientWidth) / 2);
  }, [activeId, items, animateTo]);

  useEffect(() => () => {
    if (anim.current) clearTimeout(anim.current);
  }, []);

  const scrollByDir = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    animateTo(el.scrollLeft + dir * el.clientWidth * 0.7);
  };

  // Mouse drag-to-scroll. Touch keeps native scrolling.
  const drag = useRef({ x: 0, left: 0, active: false, moved: 0 });
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = railRef.current;
    if (!el) return;
    drag.current = { x: e.clientX, left: el.scrollLeft, active: true, moved: 0 };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    const el = railRef.current;
    if (!el) return;
    const dx = e.clientX - drag.current.x;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(dx));
    el.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = chipRefs.current.findIndex((c) => c === document.activeElement);
    if (idx < 0) return;
    let n = -1;
    if (e.key === "ArrowRight") n = Math.min(items.length - 1, idx + 1);
    else if (e.key === "ArrowLeft") n = Math.max(0, idx - 1);
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = items.length - 1;
    if (n >= 0) {
      e.preventDefault();
      chipRefs.current[n]?.focus();
    }
  };

  const arrowBase =
    "absolute top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-accent/40 bg-bg/85 text-accent shadow-[var(--shadow-soft)] backdrop-blur-sm transition-all duration-300 ease-[var(--ease-out-soft)] hover:bg-accent hover:text-bg";

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Scroll filters left"
        aria-hidden={!canLeft}
        tabIndex={canLeft ? 0 : -1}
        onClick={() => scrollByDir(-1)}
        className={`${arrowBase} left-0 ${
          canLeft ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Chevron dir="left" />
      </button>

      <div
        ref={railRef}
        role="toolbar"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className="no-scrollbar filter-fade flex gap-2 overflow-x-auto scroll-px-12 px-11 py-1"
      >
        {items.map((it, i) => {
          const active = it.id === activeId;
          return (
            <button
              key={it.id}
              ref={(el) => {
                chipRefs.current[i] = el;
              }}
              type="button"
              tabIndex={active ? 0 : -1}
              aria-pressed={active}
              onClick={() => {
                if (drag.current.moved > 6) return;
                onSelect(it.id);
              }}
              className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-300 ease-[var(--ease-out-soft)] ${
                active
                  ? "border-accent bg-accent text-bg"
                  : "border-[var(--color-line)] text-text-muted hover:border-accent/50 hover:text-text"
              }`}
            >
              {it.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Scroll filters right"
        aria-hidden={!canRight}
        tabIndex={canRight ? 0 : -1}
        onClick={() => scrollByDir(1)}
        className={`${arrowBase} right-0 ${
          canRight ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Chevron dir="right" />
      </button>
    </div>
  );
}
