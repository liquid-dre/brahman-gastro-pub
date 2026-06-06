import { Reveal } from "./Reveal";
import { Button } from "./Button";
import { Parallax } from "./Parallax";
import { BullMark } from "./BullMark";
import { SITE, whatsappBooking } from "@/lib/site";

export function Reservations() {
  return (
    <section
      id="book"
      className="relative scroll-mt-24 overflow-hidden tex-paper py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 120% at 50% 0%, #1f4140 0%, var(--color-bg) 60%, #0c1f1e 100%)",
        }}
      />
      {/* the bull — the brand's mark, lit and layered behind the call to book */}
      <Parallax
        distance={70}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[70vmin] w-[108vmin] max-w-none -translate-x-1/2 -translate-y-1/2"
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(216,190,126,0.14), transparent 68%)",
          }}
        />
        <BullMark tone="layered" className="h-full w-full opacity-[0.12]" />
      </Parallax>

      <div className="relative z-[1] mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="index-num text-[0.82rem] tracking-normal">05</span>
            <span className="h-px w-8 bg-accent" />
            Reservations
            <span className="h-px w-8 bg-accent" />
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2.6rem,6.2vw,4.5rem)] font-medium leading-[1] tracking-tight text-text">
            Pull up a chair
          </h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
            Booking is quickest over WhatsApp — tell us the day, the time and how
            many are joining, and we&apos;ll have the table ready. Open daily,
            11am til 11pm.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={whatsappBooking} external withArrow>
              Book a table
            </Button>
            <Button href={`tel:+${SITE.phoneRaw}`} external>
              Call {SITE.phoneDisplay}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
