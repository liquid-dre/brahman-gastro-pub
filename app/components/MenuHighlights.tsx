import Link from "next/link";
import { Reveal } from "./Reveal";
import { Scene, type Tone } from "./Scene";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";
import { HIGHLIGHTS, type Highlight } from "@/lib/menu";
import type { MotifName } from "./Motifs";

// Real photo + a warm tone/motif fallback for each signature dish.
const ART: Record<
  Highlight["motif"],
  { motif: MotifName; tone: Tone; src: string }
> = {
  wellington: { motif: "cutlery", tone: "ember", src: "/photos/beef-wellington.jpg" },
  fish: { motif: "pint", tone: "gold", src: "/photos/fish-and-chips.jpg" },
  bangers: { motif: "wheat", tone: "ember", src: "/photos/bangers.jpg" },
  camembert: { motif: "hop", tone: "gold", src: "/photos/baked-camembert.jpg" },
};

export function MenuHighlights() {
  return (
    <section
      id="highlights"
      className="relative scroll-mt-24 overflow-hidden border-y border-[var(--color-line)] bg-surface/40 tex-paper py-24 sm:py-32"
    >
      <div className="relative z-[1] mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            index="02"
            eyebrow="From the kitchen"
            title="A few of our favourites"
            intro="Four plates that capture the table — then the full menu, food and bar, is a tap away."
          />
          <Reveal delay={120} className="hidden md:block">
            <Button href="/menu" withArrow>
              View full menu
            </Button>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((dish, i) => {
            const art = ART[dish.motif];
            return (
              <li key={dish.name} className="h-full">
                <Reveal delay={i * 90} className="h-full">
                  <Link
                    href="/menu"
                    aria-label={`${dish.name} — ${dish.price}. See the full menu`}
                    className="card-surface group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-[400ms] ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[var(--shadow-lift)] motion-reduce:hover:translate-y-0"
                  >
                    <div className="relative overflow-hidden">
                      <Scene
                        motif={art.motif}
                        tone={art.tone}
                        src={art.src}
                        decorative
                        className="aspect-[5/4] w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                        sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                        motifClassName="h-[52%] w-[52%]"
                      />
                      <span className="absolute right-3 top-3 rounded-full bg-bg/85 px-3 py-1 font-display text-sm text-accent backdrop-blur-sm">
                        {dish.price}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-xl leading-snug text-text transition-colors group-hover:text-accent-soft">
                        {dish.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">
                        {dish.blurb}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                        On the menu
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal delay={120} className="mt-12 flex justify-center md:hidden">
          <Button href="/menu" withArrow>
            View full menu
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
