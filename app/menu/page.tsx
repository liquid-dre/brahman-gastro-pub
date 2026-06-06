import type { Metadata } from "next";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MenuView } from "../components/MenuView";
import { Button } from "../components/Button";
import { Wheat, Cutlery } from "../components/Motifs";
import { SITE, whatsappBooking } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full menu at The Brahman Gastro Pub — small plates, hearty British mains, puddings, a considered wine list, draught beer, cocktails and more. Sam Levy's Village, Borrowdale.",
};

export default function MenuPage() {
  return (
    <>
      <a href="#menu-main" className="skip-link">
        Skip to menu
      </a>
      <Navbar />

      <main id="menu-main">
        {/* Header */}
        <header className="relative isolate overflow-hidden grain px-5 pb-12 pt-32 text-center sm:px-8 sm:pt-36">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(110% 90% at 50% 0%, #1d3c3b 0%, var(--color-bg) 60%)",
            }}
          />
          <Cutlery
            aria-hidden="true"
            strokeWidth={1.2}
            className="pointer-events-none absolute -left-8 top-10 -z-10 h-44 w-44 -rotate-12 text-text/[0.06] sm:h-56 sm:w-56"
          />
          <Wheat
            aria-hidden="true"
            strokeWidth={1.2}
            className="pointer-events-none absolute -right-6 top-16 -z-10 h-44 w-44 rotate-12 text-text/[0.06] sm:h-56 sm:w-56"
          />

          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-accent" />
            Food &amp; Drink
            <span className="h-px w-8 bg-accent" />
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.6rem,7vw,4.75rem)] font-medium leading-none tracking-tight text-text">
            The Menu
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-text-muted">
            Hearty British plates and a properly stocked bar. Prices in USD ($).
            {" "}
            {SITE.hours}.
          </p>
        </header>

        <MenuView />

        {/* Footer note */}
        <div className="border-t border-[var(--color-line)] bg-surface/40">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-5 py-14 text-center sm:px-8">
            <p className="font-display text-2xl text-text">
              Found something you fancy?
            </p>
            <Button href={whatsappBooking} external withArrow>
              Book a table
            </Button>
            <p className="mt-2 text-sm text-text-muted">
              {SITE.address.full} · Open daily 11am – 11pm
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
