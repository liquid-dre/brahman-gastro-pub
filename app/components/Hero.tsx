"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "./Button";
import { Parallax } from "./Parallax";
import { BullMark } from "./BullMark";
import { SITE, whatsappBooking } from "@/lib/site";

type Phase = "pre" | "bull" | "full";

export function Hero() {
  // Staged intro, sequenced off the end of the loader:
  // pre → (loader done) bull-solo for ~1.5s → full. Interruptible; reduced-motion shows full at once.
  const [phase, setPhase] = useState<Phase>("pre");
  const phaseRef = useRef<Phase>("pre");
  phaseRef.current = phase;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("full");
      return;
    }

    let hold: ReturnType<typeof setTimeout> | undefined;
    const toFull = () => {
      if (hold) clearTimeout(hold);
      setPhase("full");
    };
    const onInteract = () => {
      if (phaseRef.current === "bull") toFull();
    };
    const startBull = () => {
      if (phaseRef.current !== "pre") return;
      setPhase("bull");
      hold = setTimeout(toFull, 1500);
      window.addEventListener("scroll", onInteract, { passive: true });
      window.addEventListener("pointerdown", onInteract);
      window.addEventListener("keydown", onInteract);
    };

    const w = window as unknown as { __brkLoaded?: boolean };
    if (w.__brkLoaded) startBull();
    else window.addEventListener("brk:loaded", startBull, { once: true });

    return () => {
      if (hold) clearTimeout(hold);
      window.removeEventListener("brk:loaded", startBull);
      window.removeEventListener("scroll", onInteract);
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
    };
  }, []);

  const fg = (d: number) => ({ "--d": `${d}ms` }) as React.CSSProperties;

  return (
    <section
      data-phase={phase}
      className="hero-stage relative isolate flex min-h-[100svh] items-center overflow-hidden tex-paper pb-20 pt-28 sm:pt-32"
    >
      {/* ---- atmospheric background layers ---- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(125% 110% at 72% 8%, #21413f 0%, var(--color-bg) 50%, #0b1d1c 100%)",
          }}
        />
        {/* warm hearth glow from below */}
        <div
          className="absolute inset-x-0 bottom-0 h-2/3"
          style={{
            background:
              "radial-gradient(70% 80% at 50% 125%, rgba(194,161,78,0.26), transparent 70%)",
          }}
        />
        {/* the bull — signature centrepiece. Parallax handles drift; .hero-bull the entrance. */}
        <Parallax
          distance={80}
          className="absolute left-1/2 top-[50svh] h-[86vmin] w-[132vmin] max-w-none -translate-x-1/2 -translate-y-1/2 lg:top-[52%] lg:w-[104vmin]"
        >
          <div className="hero-bull h-full w-full">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(216,190,126,0.22), transparent 66%)",
              }}
            />
            <BullMark tone="layered" className="h-full w-full opacity-[0.22]" />
          </div>
        </Parallax>
        {/* left scrim keeps the headline crisp over the bull */}
        <div className="absolute inset-0 lg:bg-[linear-gradient(100deg,var(--color-bg)_18%,rgba(18,43,42,0.35)_46%,transparent_66%)]" />
      </div>

      <div className="relative z-[1] mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* ---- copy ---- */}
        <div className="lg:col-span-7">
          <p className="hero-fg eyebrow flex items-center gap-3" style={fg(0)}>
            <span className="h-px w-9 bg-accent" />
            {SITE.address.line1} · {SITE.address.line2}
          </p>

          <h1
            className="hero-fg mt-6 font-display text-[clamp(2.6rem,6.6vw,5.25rem)] font-medium leading-[0.97] tracking-[-0.02em] text-text"
            style={fg(80)}
          >
            An English gastropub in the{" "}
            <span className="text-accent">heart of Harare</span>
          </h1>

          <p
            className="hero-fg mt-7 max-w-lg text-lg leading-relaxed text-text-muted"
            style={fg(160)}
          >
            Beef Wellington and a proper pint, Sunday roasts and sticky toffee
            pudding — hearty British comfort, poured and plated with care at Sam
            Levy&apos;s Village.
          </p>

          <div
            className="hero-fg mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={fg(240)}
          >
            <Button href={whatsappBooking} external withArrow>
              Book a table
            </Button>
            <Button href="/menu">View menu</Button>
          </div>

          <dl
            className="hero-fg mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-[var(--color-line)] pt-7 text-sm"
            style={fg(320)}
          >
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-text-muted">
                Open
              </dt>
              <dd className="mt-1 font-medium text-text">Daily · 11am – 11pm</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-text-muted">
                Bookings
              </dt>
              <dd className="mt-1 font-medium text-text">{SITE.phoneDisplay}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.2em] text-text-muted">
                Find us
              </dt>
              <dd className="mt-1 font-medium text-text">{SITE.instagramHandle}</dd>
            </div>
          </dl>
        </div>

        {/* ---- signature photo, framed + parallaxed ---- */}
        <div className="lg:col-span-5">
          <Parallax distance={-44} className="relative mx-auto max-w-md lg:max-w-none">
            <div className="hero-fg relative" style={fg(180)}>
              {/* brass halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-[2.5rem] opacity-70 blur-2xl"
                style={{
                  background:
                    "radial-gradient(60% 60% at 60% 35%, rgba(194,161,78,0.22), transparent 70%)",
                }}
              />
              <figure className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-accent/20 shadow-[var(--shadow-lift)]">
                <Image
                  src="/photos/steak.jpg"
                  alt="A dry-aged steak with green peppercorn sauce at The Brahman"
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover"
                />
                {/* bottom scrim for caption legibility + a soft vignette; keeps the dish bright */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 0%, transparent 48%, rgba(11,29,28,0.5) 76%, rgba(11,29,28,0.9) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ boxShadow: "inset 0 0 70px rgba(0,0,0,0.28)" }}
                />
                <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-[var(--color-line)]" />
                {/* floating signature caption */}
                <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-[var(--color-line)] bg-bg/55 px-4 py-3 backdrop-blur-md">
                  <BullMark tone="brass" className="h-7 w-11 shrink-0" />
                  <span className="text-sm leading-tight text-text">
                    <span className="block font-display text-base">
                      Dry-aged &amp; chargrilled
                    </span>
                    <span className="text-text-muted">A signature of the kitchen</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </Parallax>
        </div>
      </div>

      {/* scroll cue (opacity-only fade so it keeps its centring transform) */}
      <a
        href="#story"
        aria-label="Scroll to our story"
        className={`absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-muted transition-[color,opacity] duration-700 ease-[var(--ease-out-soft)] hover:text-accent lg:flex ${
          phase === "full" ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-[0.62rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-[var(--color-line)] p-1">
          <span className="h-2 w-0.5 animate-bounce rounded-full bg-accent" />
        </span>
      </a>
    </section>
  );
}
