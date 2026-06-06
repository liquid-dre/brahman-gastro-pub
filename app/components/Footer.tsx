import Link from "next/link";
import { Logo } from "./Logo";
import { BullMark } from "./BullMark";
import { SITE, mapLink, telLink, whatsappBooking } from "@/lib/site";

const NAV = [
  { href: "/#story", label: "Story" },
  { href: "/menu", label: "Menu" },
  { href: "/#highlights", label: "Kitchen" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#visit", label: "Visit" },
];

export function Footer() {
  const year = 2026;
  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-line)] bg-bg tex-paper">
      <BullMark
        tone="cream"
        className="pointer-events-none absolute -right-[6%] bottom-[-18%] h-[42vmin] w-[64vmin] max-w-none opacity-[0.05]"
      />
      <div className="relative z-[1] mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + hours */}
          <div>
            <Logo layout="inline" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-text-muted">
              {SITE.tagline}. Hearty British comfort at Sam Levy&apos;s Village,
              Borrowdale.
            </p>
            <p className="mt-6 font-display text-2xl text-text">11am – 11pm</p>
            <p className="text-sm text-text-muted">Open every day</p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h2 className="text-xs uppercase tracking-[0.24em] text-accent">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="link-underline text-sm text-text-muted transition-colors hover:text-text"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div>
            <h2 className="text-xs uppercase tracking-[0.24em] text-accent">
              Visit &amp; book
            </h2>
            <address className="mt-5 space-y-3 text-sm not-italic text-text-muted">
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-text"
              >
                {SITE.address.line1}
                <br />
                {SITE.address.line2}
              </a>
              <a
                href={whatsappBooking}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-text"
              >
                WhatsApp bookings
              </a>
              <a
                href={telLink}
                className="block transition-colors hover:text-text"
              >
                {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block transition-colors hover:text-text"
              >
                {SITE.instagramHandle}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--color-line)] pt-7 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>Sam Levy&apos;s Village · Borrowdale · Harare · Zimbabwe</p>
        </div>
      </div>
    </footer>
  );
}
