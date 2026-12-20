import { hydrateRoot } from "react-dom/client";

import "@fontsource-variable/geist/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
import "./app/globals.css";

import type { SiteId } from "./site";
import { Site } from "./site";

const root = document.querySelector<HTMLElement>("#root")!;
const site = root.dataset.site as SiteId | undefined;
hydrateRoot(
  root,
  <Site site={site || undefined} notFound={root.dataset.notFound === "true"} />,
);
