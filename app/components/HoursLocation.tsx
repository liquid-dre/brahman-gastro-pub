import { Reveal } from "./Reveal";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";
import { SITE, mapEmbedUrl, mapLink, telLink, whatsappBooking } from "@/lib/site";

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 border-t border-[var(--color-line)] py-4">
      <dt className="text-xs uppercase tracking-[0.22em] text-text-muted">
        {label}
      </dt>
      <dd className="text-text">{children}</dd>
    </div>
  );
}

export function HoursLocation() {
  return (
    <section
      id="visit"
      className="relative scroll-mt-24 border-t border-[var(--color-line)] bg-surface/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Details */}
          <div>
            <SectionHeading
              index="04"
              eyebrow="Find us"
              title="Open daily, in the heart of Borrowdale"
            />

            <Reveal delay={120}>
              <div className="card-surface edge-brass mt-9 rounded-2xl p-7 [--edge-inset:1.75rem]">
                <p className="font-display text-3xl text-text">11am – 11pm</p>
                <p className="mt-1 text-text-muted">
                  Every day of the week · kitchen &amp; bar
                </p>

                <dl className="mt-4">
                  <InfoRow label="Address">
                    <span className="block">{SITE.address.line1}</span>
                    <span className="block">{SITE.address.line2}</span>
                  </InfoRow>
                  <InfoRow label="Bookings & WhatsApp">
                    <a
                      href={telLink}
                      className="link-underline transition-colors hover:text-accent-soft"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </InfoRow>
                  <InfoRow label="Instagram">
                    <a
                      href={SITE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline transition-colors hover:text-accent-soft"
                    >
                      {SITE.instagramHandle}
                    </a>
                  </InfoRow>
                </dl>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button href={whatsappBooking} external withArrow>
                    Book on WhatsApp
                  </Button>
                  <Button href={mapLink} external>
                    Get directions
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={120}>
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-2xl border border-[var(--color-line)] shadow-[var(--shadow-soft)]">
              {/* Branded fallback shown behind the map while it loads (or if blocked) */}
              <div
                className="absolute inset-0 grid place-items-center"
                style={{
                  background:
                    "radial-gradient(120% 100% at 50% 0%, #20413f 0%, var(--color-bg) 70%)",
                }}
              >
                <div className="flex flex-col items-center gap-3 text-center text-text-muted">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-9 w-9 text-accent"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <span className="font-display text-lg text-text">
                    Sam Levy&apos;s Village
                  </span>
                  <span className="text-sm">Borrowdale, Harare</span>
                </div>
              </div>
              <iframe
                title="Map showing The Brahman Gastro Pub at Sam Levy's Village, Borrowdale, Harare"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full grayscale-[0.2] contrast-[1.05]"
                style={{ border: 0, colorScheme: "light" }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
