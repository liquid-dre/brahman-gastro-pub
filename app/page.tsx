import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { MenuHighlights } from "./components/MenuHighlights";
import { Gallery } from "./components/Gallery";
import { HoursLocation } from "./components/HoursLocation";
import { Reservations } from "./components/Reservations";
import { Footer } from "./components/Footer";
import { SITE } from "@/lib/site";

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  description: SITE.description,
  servesCuisine: ["British", "Gastropub", "Pub Food"],
  priceRange: "$$",
  telephone: `+${SITE.phoneRaw}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.line1,
    addressLocality: "Borrowdale",
    addressRegion: "Harare",
    addressCountry: "ZW",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "11:00",
    closes: "23:00",
  },
  sameAs: [SITE.instagramUrl],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
      />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <MenuHighlights />
        <Gallery />
        <HoursLocation />
        <Reservations />
      </main>
      <Footer />
    </>
  );
}
