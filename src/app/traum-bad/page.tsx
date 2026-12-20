import { Fragment } from "react";

import { ClickableImage } from "@/components/clickable-image";
import { Heading } from "@/components/heading";
import { Button } from "@/components/ui/button";

const COMPARISONS = [
  {
    before: [
      "/images/traum-bad/comparisons/before-01a.jpeg",
      "/images/traum-bad/comparisons/before-01b.jpeg",
    ],
    after: [
      "/images/traum-bad/comparisons/after-01a.jpeg",
      "/images/traum-bad/comparisons/after-01b.jpeg",
    ],
  },
  {
    before: [
      "/images/traum-bad/comparisons/before-02a.jpeg",
      "/images/traum-bad/comparisons/before-02b.jpeg",
    ],
    after: [
      "/images/traum-bad/comparisons/after-02a.jpeg",
      "/images/traum-bad/comparisons/after-02b.jpeg",
    ],
  },
  {
    before: [
      "/images/traum-bad/comparisons/before-03a.jpeg",
      "/images/traum-bad/comparisons/before-03b.jpeg",
    ],
    after: [
      "/images/traum-bad/comparisons/after-03a.jpeg",
      "/images/traum-bad/comparisons/after-03b.jpeg",
    ],
  },
  {
    before: ["/images/traum-bad/comparisons/before-04a.jpeg"],
    after: [
      "/images/traum-bad/comparisons/after-04a.jpeg",
      "/images/traum-bad/comparisons/after-04b.jpeg",
    ],
  },
  {
    before: ["/images/traum-bad/comparisons/before-05a.jpeg"],
    after: [
      "/images/traum-bad/comparisons/after-05a.jpeg",
      "/images/traum-bad/comparisons/after-05b.jpeg",
    ],
  },
  {
    before: [
      "/images/traum-bad/comparisons/before-06a.jpeg",
      "/images/traum-bad/comparisons/before-06b.jpeg",
    ],
    after: [
      "/images/traum-bad/comparisons/after-06a.jpeg",
      "/images/traum-bad/comparisons/after-06b.jpeg",
    ],
  },
  {
    before: ["/images/traum-bad/comparisons/before-07a.jpeg"],
    after: ["/images/traum-bad/comparisons/after-07a.jpeg"],
  },
  {
    before: [
      "/images/traum-bad/comparisons/before-08a.jpeg",
      "/images/traum-bad/comparisons/before-08b.jpeg",
    ],
    after: ["/images/traum-bad/comparisons/after-08a.jpeg"],
  },
];

function ComparisonSide({
  images,
  before = false,
}: {
  images: string[];
  before?: boolean;
}) {
  return (
    <div className="mx-3 mt-6 max-w-md">
      <h3 className="text-accent mb-2 text-center text-xl uppercase">
        {before ? "Vorher" : "Nachher"}
      </h3>
      <div className="grid grid-cols-[repeat(auto-fit,_minmax(0,_1fr))] place-items-center gap-2">
        {images.map((image, index) => (
          <ClickableImage
            key={`comparison-${before ? "before" : "after"}-${index}`}
            src={image}
            alt={`${before ? "Vorher" : "Nachher"} Foto ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function TraumBad() {
  return (
    <div>
      <div className="my-10 flex flex-col items-center justify-between gap-8 xl:flex-row xl:items-stretch">
        <ClickableImage
          src={"/images/traum-bad/bathroom_new.jpg"}
          alt="Duschkabine"
          height={400}
          priority
        />
        <div className="relative max-w-lg">
          <Heading>Seniorengerechte Badezimmer</Heading>
          <h3 className="mb-1 pt-2 font-semibold">
            Umbau von Badewanne zu Dusche und Duschen zu Dusche
          </h3>
          <p className="space-y-2 text-sm sm:text-base">
            Barrierefreiheit verdient bei der Renovierung oder Neugestaltung eines
            Badezimmers Beachtung. Neben der Erleichterung des Alltags für Menschen mit
            Behinderung hat das drei Gründe. Erstens erhöht eine barrierefreie
            Badezimmergestaltung die Chancen, im Alter möglichst lange in der eigenen
            Wohnung bleiben zu können. Zweitens muss ein barrierefreies Bad nicht mehr
            nach Krankenhaus oder Seniorenheim aussehen, sondern kann im ganz normalen,
            modernen Stil gestaltet werden und jedem, der es benutzt, mehr Komfort bieten.
            Drittens wird die barrierefreie Umgestaltung unter Umständen auch dann vom
            Staat gefördert, wenn noch keine akute Notwendigkeit dafür vorliegt.
          </p>
          <Button asChild className="mt-4" variant="outline">
            <a href="/KfW-Foerderung_455_m_Links_Maerz_2017.pdf">KfW Förderung</a>
          </Button>
        </div>
      </div>
      <div className="mb-20 grid w-full place-items-center">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {COMPARISONS.map((comparison, index) => (
            <Fragment key={`comparison-${index}`}>
              <ComparisonSide images={comparison.before} before />
              <ComparisonSide images={comparison.after} />
            </Fragment>
          ))}
        </div>
      </div>
      <Heading>Weitere Nachher-Eindrücke</Heading>
      <div className="mt-10 flex w-full justify-center">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[
            "/images/traum-bad/uncompared/after-01.jpeg",
            "/images/traum-bad/uncompared/after-02.jpeg",
            "/images/traum-bad/uncompared/after-03.jpeg",
          ].map((image, index) => (
            <ClickableImage
              key={`uncompared-${index}`}
              src={image}
              alt={`Nachher-Eindrücke Foto ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
