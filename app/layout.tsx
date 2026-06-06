import type { Metadata, Viewport } from "next";
import { Fraunces, Mulish } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Loader } from "./components/Loader";

// Display serif with real character for the gastropub wordmark + headings.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

// Warm, highly legible humanist sans for body copy.
const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thebrahmangastro.co.zw"),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "gastropub Harare",
    "Sam Levy's Village restaurant",
    "Borrowdale pub",
    "English pub Zimbabwe",
    "Beef Wellington Harare",
    "The Brahman Gastro Pub",
  ],
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type: "website",
    locale: "en_ZW",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#122b2a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${mulish.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {/* Signature loader — plays on every load, never gates the page beneath */}
        <Loader />
        {children}
      </body>
    </html>
  );
}
