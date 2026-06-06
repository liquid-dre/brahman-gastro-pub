// Canonical brand + contact constants for The Brahman Gastro Pub.
// Single source of truth — referenced across the navbar, footer, reservations,
// and metadata so contact details never drift between pages.

export const SITE = {
  name: "The Brahman Gastro Pub",
  shortName: "The Brahman",
  tagline: "An English gastropub in the heart of Harare",
  description:
    "A warm, characterful English gastropub at Sam Levy's Village, Borrowdale. Hearty plates, a proper bar, and an unhurried welcome — open daily 11am til 11pm.",
  hours: "Open daily · 11am – 11pm",
  hoursShort: "11am – 11pm, daily",
  address: {
    line1: "Sam Levy's Village",
    line2: "Borrowdale, Harare",
    full: "Sam Levy's Village, Borrowdale, Harare, Zimbabwe",
  },
  phoneDisplay: "+263 783 899 333",
  // Digits only, for tel: and wa.me links
  phoneRaw: "263783899333",
  instagramHandle: "@thebrahmangastro_",
  instagramUrl: "https://instagram.com/thebrahmangastro_",
  currency: "USD",
} as const;

// Pre-filled WhatsApp booking link.
export const whatsappBooking = (() => {
  const message =
    "Hi The Brahman Gastro Pub! I'd like to book a table. Date, time and number of guests:";
  return `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(message)}`;
})();

export const telLink = `tel:+${SITE.phoneRaw}`;

// Google Maps embed for Sam Levy's Village, Borrowdale.
export const mapEmbedUrl =
  "https://www.google.com/maps?q=Sam+Levy%27s+Village+Borrowdale+Harare&output=embed";

export const mapLink =
  "https://www.google.com/maps/search/?api=1&query=Sam+Levy%27s+Village+Borrowdale+Harare";
