import Image from "next/image";
import { Reveal } from "./Reveal";
import { Wheat } from "./Motifs";

const VALUES = [
  {
    title: "A proper kitchen",
    body: "Slow roasts, hand-made pies and dry-aged steaks — cooked the way a British pub should, with no shortcuts.",
  },
  {
    title: "A well-kept bar",
    body: "Draught on tap, a considered wine list and cocktails poured with a steady hand — from a crisp pint to a Negroni.",
  },
  {
    title: "An easy welcome",
    body: "Warm light, worn-in comfort and a table that's yours for the evening. Stay for one, stay for the night.",
  },
];

export function About() {
  return (
    <section
      id="story"
      className="relative scroll-mt-24 overflow-hidden tex-paper py-24 sm:py-32"
    >
      <div className="relative z-[1] mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* The mark */}
          <Reveal className="order-last lg:order-first">
            <div className="mx-auto max-w-md lg:mx-0">
              <div className="relative">
                {/* soft brass halo */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-5 -z-10 rounded-[2.75rem] opacity-70 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(60% 60% at 50% 45%, rgba(194,161,78,0.20), transparent 70%)",
                  }}
                />
                <div className="relative aspect-square w-full overflow-hidden rounded-[1.75rem] border border-accent/25 bg-bg shadow-2xl shadow-black/45">
                  <Image
                    src="/brand/brahman-logo.png"
                    alt="The Brahman Gastro Pub logo — a Brahman bull above the wordmark"
                    fill
                    priority
                    sizes="(min-width: 1024px) 45vw, 90vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[var(--color-line)]" />
                </div>
              </div>
              <div className="mt-6 flex items-center justify-center gap-3 text-center">
                <Wheat
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-accent"
                  strokeWidth={1.6}
                />
                <p className="text-sm text-text-muted">
                  Hearty British comfort · Sam Levy&apos;s Village, Borrowdale
                </p>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3">
                <span className="index-num text-[0.82rem] tracking-normal">01</span>
                <span className="h-px w-8 bg-accent" />
                Our story
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.04] tracking-tight text-text">
                A little corner of England, poured in Borrowdale
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 text-lg leading-relaxed text-text-muted">
                The Brahman is a proper gastropub — the kind you&apos;d happily
                lose an afternoon in. We took the soul of the British local — the
                hum of conversation, a fire&apos;s worth of warmth, generous
                plates — and gave it a home at Sam Levy&apos;s Village.
              </p>
            </Reveal>
            <Reveal delay={210}>
              <p className="mt-4 text-lg leading-relaxed text-text-muted">
                Expect Beef Wellington and beer-battered fish, bangers cradled in
                buttery mash, and a bar that knows its way around both a cask ale
                and a good Negroni.
              </p>
            </Reveal>

            <dl className="edge-brass mt-10 grid gap-px overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-line)] shadow-[var(--shadow-soft)] sm:grid-cols-3">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={i * 90} className="bg-bg">
                  <div className="h-full p-6">
                    <dt className="font-display text-xl text-accent">{v.title}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-text-muted">
                      {v.body}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
