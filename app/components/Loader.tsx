"use client";

import { useEffect, useRef, useState } from "react";
import { MOTIFS, type MotifName } from "./Motifs";
import { Logo } from "./Logo";

/* ----------------------------------------------------------------------------
   Signature loader — plays on every load/reload (never gated by sessionStorage).
   Four beats: (1) wordmark fades in, (2) a dense motif field draws in around a
   clear central reading zone, (3) key shapes fill with brass, (4) a decisive
   diagonal line sweeps and a clip-path wipe reveals the page.
   Skippable (click / tap / key); reduced motion removes it entirely.
---------------------------------------------------------------------------- */

type Placement = {
  m: MotifName;
  x: number; // left %
  y: number; // top %
  s: number; // size (vmin)
  r: number; // rotation deg
  d: number; // draw delay (ms)
};

// Deterministic field (no Math.random — keeps SSR and client markup identical).
// Center band (~x 33–67, y 33–62) is intentionally left clear for the wordmark.
const FIELD: Placement[] = [
  { m: "wheat", x: 8, y: 11, s: 13, r: -14, d: 120 },
  { m: "pint", x: 21, y: 18, s: 11, r: 8, d: 260 },
  { m: "hop", x: 34, y: 9, s: 9, r: -6, d: 380 },
  { m: "cutlery", x: 50, y: 13, s: 10, r: 0, d: 60 },
  { m: "wheat", x: 66, y: 8, s: 10, r: 12, d: 300 },
  { m: "pint", x: 80, y: 16, s: 12, r: -10, d: 180 },
  { m: "bull", x: 92, y: 10, s: 14, r: 6, d: 420 },
  { m: "hop", x: 5, y: 30, s: 10, r: 10, d: 520 },
  { m: "cutlery", x: 95, y: 30, s: 11, r: -8, d: 480 },
  { m: "bull", x: 8, y: 50, s: 15, r: -6, d: 240 },
  { m: "wheat", x: 93, y: 50, s: 13, r: 8, d: 340 },
  { m: "pint", x: 4, y: 70, s: 11, r: 12, d: 600 },
  { m: "hop", x: 96, y: 67, s: 10, r: -12, d: 560 },
  { m: "cutlery", x: 11, y: 86, s: 11, r: 6, d: 200 },
  { m: "wheat", x: 25, y: 90, s: 12, r: -10, d: 360 },
  { m: "bull", x: 39, y: 88, s: 13, r: 8, d: 140 },
  { m: "pint", x: 53, y: 91, s: 11, r: -6, d: 440 },
  { m: "hop", x: 67, y: 89, s: 9, r: 10, d: 300 },
  { m: "wheat", x: 80, y: 90, s: 12, r: -12, d: 500 },
  { m: "cutlery", x: 92, y: 85, s: 10, r: 6, d: 240 },
  { m: "hop", x: 18, y: 38, s: 8, r: -8, d: 700 },
  { m: "pint", x: 82, y: 39, s: 9, r: 8, d: 660 },
  { m: "wheat", x: 16, y: 63, s: 9, r: 14, d: 620 },
  { m: "cutlery", x: 84, y: 62, s: 9, r: -10, d: 680 },
  { m: "bull", x: 50, y: 80, s: 11, r: 0, d: 760 },
  { m: "wheat", x: 30, y: 25, s: 8, r: -10, d: 560 },
  { m: "hop", x: 70, y: 25, s: 8, r: 10, d: 520 },
];

// Cumulative phase timeline (ms from mount). Total ≈ 3.85s, polish over speed.
const TIMELINE = {
  text: 80,
  draw: 640,
  fill: 1850,
  sweep: 2650,
  wipe: 3050,
  done: 3850,
} as const;

type Phase = "idle" | "text" | "draw" | "fill" | "sweep" | "wipe";
const ORDER: Phase[] = ["idle", "text", "draw", "fill", "sweep", "wipe"];

export function Loader() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [done, setDone] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setDone(true);
      return;
    }

    // Lock scroll while the loader is on screen.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const schedule = (fn: () => void, ms: number) =>
      timers.current.push(setTimeout(fn, ms));

    schedule(() => setPhase("text"), TIMELINE.text);
    schedule(() => setPhase("draw"), TIMELINE.draw);
    schedule(() => setPhase("fill"), TIMELINE.fill);
    schedule(() => setPhase("sweep"), TIMELINE.sweep);
    schedule(() => setPhase("wipe"), TIMELINE.wipe);
    schedule(() => setDone(true), TIMELINE.done);

    const skip = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
      setPhase("wipe");
      timers.current.push(setTimeout(() => setDone(true), 800));
    };

    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);

    return () => {
      timers.current.forEach(clearTimeout);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Restore scroll and signal the hero the moment the loader is done.
  useEffect(() => {
    if (done) {
      document.body.style.overflow = "";
      (window as unknown as { __brkLoaded?: boolean }).__brkLoaded = true;
      window.dispatchEvent(new CustomEvent("brk:loaded"));
    }
  }, [done]);

  if (done) return null;

  const idx = ORDER.indexOf(phase);
  const classes = [
    "brk-loader",
    idx >= 1 && "is-text",
    idx >= 2 && "is-draw",
    idx >= 3 && "is-fill",
    idx >= 4 && "is-sweep",
    idx >= 5 && "is-wipe",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} aria-hidden="true">
      <div className="brk-field">
        {FIELD.map((f, i) => {
          const Motif = MOTIFS[f.m];
          return (
            <span
              key={i}
              className="brk-motif"
              style={
                {
                  left: `${f.x}%`,
                  top: `${f.y}%`,
                  width: `${f.s}vmin`,
                  height: `${f.s}vmin`,
                  "--r": `${f.r}deg`,
                  "--d": `${f.d}ms`,
                } as React.CSSProperties
              }
            >
              <Motif strokeWidth={1.5} />
            </span>
          );
        })}
      </div>

      <div className="brk-veil" />

      <div className="brk-center">
        <Logo layout="stacked" />
        <p className="brk-tagline">Harare&apos;s English Gastropub</p>
      </div>

      <svg
        className="brk-sweep"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="90"
          x2="100"
          y2="10"
          pathLength={1}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <span className="brk-skip">Tap to enter</span>
    </div>
  );
}
