import { renderToStaticMarkup, renderToString } from "react-dom/server";

import type { Page } from "./site";
import { Site, SiteHead } from "./site";

export { resolvePage } from "./site";

export const pages = {
  "404.html": { notFound: true },
  "das-profiteam/index.html": { site: "das-profiteam", notFound: false },
  "das-profiteam/404.html": { site: "das-profiteam", notFound: true },
  "traum-bad/index.html": { site: "traum-bad", notFound: false },
  "traum-bad/404.html": { site: "traum-bad", notFound: true },
} satisfies Record<string, Page>;

export function render(template: string, page: Page) {
  const state = `data-site="${page.site ?? ""}" data-not-found="${page.notFound}"`;
  return template
    .replace('id="root"', `id="root" ${state}`)
    .replace("<!--site-head-->", () => renderToStaticMarkup(<SiteHead {...page} />))
    .replace("<!--site-content-->", () => renderToString(<Site {...page} />));
}
