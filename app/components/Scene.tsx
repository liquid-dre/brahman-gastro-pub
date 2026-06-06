import Image from "next/image";
import { MOTIFS, type MotifName } from "./Motifs";

/* ----------------------------------------------------------------------------
   Scene — the site's image surface.
   When a real photograph exists (drop a file in /public and pass `src`), it is
   rendered with next/image (object-cover, lazy unless `priority`). Until then
   it renders a warm, art-directed placeholder — layered candle-lit gradients,
   a large brass line motif, vignette and grain — so even at large breakpoints
   there are no flat "template" placeholders. Swapping in photography is a
   one-line change at the call site.
---------------------------------------------------------------------------- */

export type Tone = "ember" | "gold" | "teal" | "pour";

const TONES: Record<Tone, { bg: string; glow: string }> = {
  // Deep roasted red-browns — steaks, Wellington, pies
  ember: {
    bg: "radial-gradient(120% 110% at 28% 18%, #5d3622 0%, #3a241a 42%, #182a27 100%)",
    glow: "radial-gradient(60% 50% at 70% 88%, rgba(194,161,78,0.35), transparent 70%)",
  },
  // Golden fried tones — fish & chips, camembert, croquettes
  gold: {
    bg: "radial-gradient(120% 110% at 72% 22%, #7c5a26 0%, #43331b 44%, #16302d 100%)",
    glow: "radial-gradient(55% 50% at 26% 82%, rgba(216,190,126,0.34), transparent 72%)",
  },
  // Brand teal atmosphere — story, gallery, interiors
  teal: {
    bg: "radial-gradient(120% 110% at 30% 24%, #20413f 0%, #163433 46%, #0d201f 100%)",
    glow: "radial-gradient(55% 48% at 78% 84%, rgba(194,161,78,0.26), transparent 72%)",
  },
  // Amber pour — drinks, the bar
  pour: {
    bg: "radial-gradient(120% 110% at 68% 20%, #8a5e22 0%, #3c2c17 46%, #15302d 100%)",
    glow: "radial-gradient(55% 50% at 28% 86%, rgba(216,190,126,0.38), transparent 70%)",
  },
};

export function Scene({
  motif,
  tone = "teal",
  className = "",
  src,
  alt = "",
  priority = false,
  sizes = "100vw",
  motifClassName = "h-[58%] w-[58%]",
  decorative = false,
}: {
  motif: MotifName;
  tone?: Tone;
  className?: string;
  /** Optional real photo under /public (e.g. "/photos/wellington.jpg"). */
  src?: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  motifClassName?: string;
  /** Mark as decorative when surrounding text/markup already conveys it. */
  decorative?: boolean;
}) {
  const Motif = MOTIFS[motif];
  const t = TONES[tone];

  // a11y: a real photo lets the <img alt> carry the label; a placeholder needs
  // role="img" on the wrapper; decorative usages are hidden from the AX tree.
  const a11y = decorative
    ? { "aria-hidden": true as const }
    : src
      ? {}
      : { role: "img", "aria-label": alt || undefined };

  return (
    <div
      className={`relative isolate overflow-hidden grain ${className}`}
      style={{ background: t.bg }}
      {...a11y}
    >
      {src ? (
        <Image
          src={src}
          alt={decorative ? "" : alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <>
          {/* warm light bloom */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: t.glow }}
          />
          {/* large brass motif, gently off-centre */}
          <Motif
            aria-hidden="true"
            strokeWidth={1.4}
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-accent/80 ${motifClassName}`}
          />
          {/* hairline frame + vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ boxShadow: "inset 0 0 130px rgba(0,0,0,0.55)" }}
          />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[var(--color-line)]" />
        </>
      )}
    </div>
  );
}
