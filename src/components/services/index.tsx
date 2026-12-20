import type { Service } from "@/lib/types";
import { ServiceCard } from "@/components/services/service-card";

import { Heading } from "../heading";

const SERVICES: Service[] = [
  {
    label: "Komplettbad-Umbau und Sanitärarbeiten",
    image: "/images/das-profiteam/services/bathtub_renovation.jpg",
  },
  {
    label:
      "Installation von Wasserleitungen, Anschlüssen und Sanitärsystemen für Neubauten, Renovierungen und Modernisierungen",
    image: "/images/das-profiteam/services/water_pipe_installation.jpg",
  },
  {
    label: "Montage von Gartenwasserzählern",
    image: "/images/das-profiteam/services/garden_pipe_installation.jpg",
  },
  {
    label: "Installation von Heizungsanlagen",
    image: "/images/das-profiteam/services/heating_system_installation.jpg",
  },
  {
    label: "Badfliesen, Fliesenspiegel und Wände fliesen",
    image: "/images/das-profiteam/services/bathroom_tiling.jpg",
  },
  {
    label: "Armaturen anschließen und tauschen",
    image: "/images/das-profiteam/services/faucet_installation.jpg",
  },
  {
    label: "Waschbeckenmontage",
    image: "/images/das-profiteam/services/sink_installation.jpg",
  },
  {
    label: "WC-Montage",
    image: "/images/das-profiteam/services/toilet_installation.jpg",
  },
  {
    label: "Badewannen- und Duschkabinenmontage",
    image: "/images/das-profiteam/services/shower_cabin_installation.jpg",
  },
];

export function Services() {
  return (
    <div className="flex flex-col items-center justify-center">
      <Heading>Unsere Leistungen</Heading>
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-10 lg:grid-cols-3 lg:gap-16">
        {SERVICES.map((service, index) => (
          <ServiceCard key={service.label} service={service} priority={index < 3} />
        ))}
      </div>
    </div>
  );
}
