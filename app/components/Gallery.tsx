"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Scene, type Tone } from "./Scene";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import type { MotifName } from "./Motifs";

/* ----------------------------------------------------------------------------
   Gallery carousel.
   Behaviour preserved from the source snippet (directional slide, blurred
   backdrop of the current frame, caption), but re-skinned to Brahman — teal
   surfaces, cream type, brass controls + caption — and re-timed by
   emil-design-eng: the snippet shipped no `transition`, so Motion fell back to
   a bouncy spring. Replaced with the site easing (cubic-bezier .22,1,.36,1) and
   a reduced-motion path that is opacity-only.

   Icons are inline SVGs to match the site's existing icon language (custom
   line-art / inline SVG) — react-icons is intentionally NOT introduced.

   Slides render through `Scene`, the same art-directed image surface used
   across the rest of the site (hero, story, highlights), at every breakpoint —
   no flat template fallbacks. Real photography drops in later via Scene's
   `src` prop with zero markup changes.
---------------------------------------------------------------------------- */

type Slide = {
  motif: MotifName;
  tone: Tone;
  caption: string;
  /** Optional real photo under /public — Scene uses it automatically. */
  src?: string;
};

const SLIDES: Slide[] = [
  { motif: "cutlery", tone: "ember", src: "/photos/steak.jpg", caption: "Dry-aged sirloin, green peppercorn & roast potatoes" },
  { motif: "cutlery", tone: "ember", src: "/photos/beef-wellington.jpg", caption: "Beef Wellington, our signature" },
  { motif: "wheat", tone: "ember", src: "/photos/toad-sausages.jpg", caption: "Toad in the hole, rosemary & roast tomato" },
  { motif: "pint", tone: "gold", src: "/photos/fish-and-chips.jpg", caption: "Beer-battered fish & chips" },
  { motif: "hop", tone: "gold", src: "/photos/baked-camembert.jpg", caption: "Baked camembert, to share" },
  { motif: "cutlery", tone: "ember", src: "/photos/sunday-roast.jpg", caption: "Sunday roast, all the trimmings" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export function Gallery() {
  const [idx, setIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);
  const reduce = useReducedMotion() ?? false;

  const n = SLIDES.length;
  // Proper modulo so negative counters wrap correctly (the snippet's
  // Math.abs(idx % n) mis-maps negative indices, e.g. -1 → 1 instead of n-1).
  const current = ((idx % n) + n) % n;
  const trend: 1 | -1 = idx >= prevIdx ? 1 : -1;
  const slide = SLIDES[current];

  const go = (dir: 1 | -1) => {
    setPrevIdx(idx);
    setIdx((v) => v + dir);
  };

  const jumpTo = (target: number) => {
    if (target === current) return;
    setPrevIdx(idx);
    setIdx((v) => v + (target - current));
  };

  // Swipe support (pointer events — no conflict with Motion's layout anims).
  let startX = 0;
  const onPointerDown = (e: React.PointerEvent) => {
    startX = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 44) go(dx < 0 ? 1 : -1);
  };

  const slideTransition = {
    duration: reduce ? 0.35 : 0.55,
    ease: EASE,
  };

  const imgVariants = {
    enter: (t: 1 | -1) => ({
      x: reduce ? 0 : t === 1 ? "8%" : "-8%",
      opacity: 0,
    }),
    center: { x: "0%", opacity: 1 },
    exit: (t: 1 | -1) => ({
      x: reduce ? 0 : t === 1 ? "-8%" : "8%",
      opacity: 0,
    }),
  };

  const captionVariants = {
    enter: { y: reduce ? 0 : 12, opacity: 0 },
    center: { y: 0, opacity: 1 },
    exit: { y: reduce ? 0 : -12, opacity: 0 },
  };

  return (
    <section id="gallery" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="The room & the table"
          title="An evening at The Brahman"
          intro="Warm light, full plates and good company — a feel for the place before you arrive."
          align="center"
          className="mb-14"
        />

        <Reveal>
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Photos from The Brahman Gastro Pub"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(-1);
              if (e.key === "ArrowRight") go(1);
            }}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            className="relative h-[clamp(420px,54vw,640px)] touch-pan-y select-none overflow-hidden rounded-3xl border border-[var(--color-line)] bg-surface"
          >
            {/* Stable live region — announces slide changes to screen readers */}
            <div aria-live="polite" className="sr-only">
              {`Photo ${current + 1} of ${n}: ${slide.caption}`}
            </div>

            {/* Blurred backdrop of the current frame */}
            <AnimatePresence initial={false}>
              <motion.div
                key={`bg-${slide.caption}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.45 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="absolute inset-0"
              >
                <Scene
                  motif={slide.motif}
                  tone={slide.tone}
                  src={slide.src}
                  decorative
                  className="h-full w-full scale-110 blur-2xl"
                  motifClassName="h-[55%] w-[55%]"
                  sizes="100vw"
                />
              </motion.div>
            </AnimatePresence>
            {/* teal wash for cohesion + legibility */}
            <div className="pointer-events-none absolute inset-0 bg-bg/45" />

            {/* Foreground frame */}
            <div className="absolute inset-0 flex items-center justify-center px-14 py-9 sm:px-20 sm:py-12">
              <div className="relative h-full w-full max-w-4xl">
                <AnimatePresence initial={false} custom={trend}>
                  <motion.div
                    key={slide.caption}
                    custom={trend}
                    variants={imgVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={slideTransition}
                    className="absolute inset-0"
                  >
                    <Scene
                      motif={slide.motif}
                      tone={slide.tone}
                      src={slide.src}
                      decorative
                      priority={current === 0}
                      className="h-full w-full rounded-2xl shadow-2xl shadow-black/40 ring-1 ring-[var(--color-line)]"
                      motifClassName="h-[42%] w-[42%]"
                      sizes="(min-width: 1024px) 56rem, 100vw"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Prev / next — brass */}
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-accent/40 bg-bg/70 text-accent backdrop-blur-sm transition-colors duration-300 ease-[var(--ease-out-soft)] hover:bg-accent hover:text-bg sm:left-5"
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-accent/40 bg-bg/70 text-accent backdrop-blur-sm transition-colors duration-300 ease-[var(--ease-out-soft)] hover:bg-accent hover:text-bg sm:right-5"
            >
              <Chevron dir="right" />
            </button>

            {/* Caption — brass index + cream text (decorative; SR uses live region) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-4 left-4 z-20 sm:bottom-6 sm:left-6"
            >
              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={slide.caption}
                  variants={captionVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduce ? 0.25 : 0.4, ease: EASE }}
                  className="flex items-center gap-3 rounded-full border border-[var(--color-line)] bg-bg/75 py-2 pl-3 pr-5 backdrop-blur-md"
                >
                  <span className="font-display text-sm tabular-nums text-accent">
                    {String(current + 1).padStart(2, "0")}
                    <span className="text-text-muted">/{String(n).padStart(2, "0")}</span>
                  </span>
                  <span className="h-4 w-px bg-[var(--color-line)]" />
                  <span className="text-sm font-medium text-text sm:text-base">
                    {slide.caption}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots */}
            <div className="absolute bottom-5 right-4 z-20 hidden items-center gap-2 sm:right-6 sm:flex">
              {SLIDES.map((s, i) => (
                <button
                  key={s.caption}
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-label={`Go to photo ${i + 1}: ${s.caption}`}
                  aria-current={i === current}
                  className="group flex h-6 items-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ease-[var(--ease-out-soft)] ${
                      i === current
                        ? "w-6 bg-accent"
                        : "w-1.5 bg-text-muted/50 group-hover:bg-text-muted"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
