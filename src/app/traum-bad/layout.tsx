import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";

import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Banner } from "@/components/navigation/banner";
import { DAS_PROFITEAM, DAS_PROFITEAM_URL, TRAUM_BAD_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title:
    "Traum Bad – Professionelle Badsanierung & Renovierung in Berlin | Ihr Experte für Traumbäder",
  description:
    "Von der schnellen Badewannen-Reparatur bis zur Komplettsanierung: Wir verwandeln Ihr Badezimmer in eine Wohlfühl-Oase mit festen Preisen und deutschlandweitem Service.",
  metadataBase: new URL(TRAUM_BAD_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    images: {
      url: "/images/traum-bad/og-image.png",
      width: 1200,
      height: 630,
      alt: "Modernes Badezimmer mit hochwertiger Sanitärausstattung",
      type: "image/png",
    },
    title: "Traum Bad – Individuelle Badezimmergestaltung in Berlin | Machulec Gerpol",
    description:
      "Professionelle Badrenovierung mit 3D-Planung, festen Preisen und deutschlandweitem Service - Ihr Partner für Traumbäder seit 1995",
    siteName: "Traum Bad - Badsanierung Berlin",
  },
  keywords: [
    "Badsanierung Berlin",
    "Badrenovierung",
    "Traumbad Gestaltung",
    "Badezimmer Komplettumbau",
    "Wasserschaden Reparatur",
    "Barrierefreies Bad",
    "3D Badplanung",
    "Fliesenarbeiten Berlin",
    "Sanitärinstallation",
    "Badezimmer Modernisierung",
  ],
};

export default function TraumBadLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Banner title="Traum Bad" />
      <Hero />
      <main className="grow px-4 sm:px-10 md:px-28">{children}</main>
      <Footer
        contactFromEmail={`Traum Bad <traum-bad@${DAS_PROFITEAM}>`}
        ctaText="Suchen Sie einen Fachmann für Sanitär- und Heizungsinstallation?"
        ctaLabel={`Besuchen Sie ${DAS_PROFITEAM_URL}`}
        ctaUrl={DAS_PROFITEAM_URL}
      />
      <Script
        defer
        src="https://analytics.guzek.uk/script.js"
        data-website-id="c8d22e90-35e4-4ffa-9c01-ee80aaa2954a"
      ></Script>
    </>
  );
}
