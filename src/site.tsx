import DasProfiteamLayout, {
  metadata as profiteamMetadata,
} from "./app/das-profiteam/layout";
import DasProfiteam from "./app/das-profiteam/page";
import RootLayout from "./app/layout";
import NotFound from "./app/not-found";
import TraumBadLayout, { metadata as traumBadMetadata } from "./app/traum-bad/layout";
import TraumBad from "./app/traum-bad/page";
import { UMAMI_SCRIPT_ID } from "./lib/analytics";
import { DAS_PROFITEAM, TRAUM_BAD } from "./lib/constants";

const sites = {
  "das-profiteam": {
    host: DAS_PROFITEAM,
    Layout: DasProfiteamLayout,
    Home: DasProfiteam,
    metadata: profiteamMetadata,
  },
  "traum-bad": {
    host: TRAUM_BAD,
    Layout: TraumBadLayout,
    Home: TraumBad,
    metadata: traumBadMetadata,
  },
};

export type SiteId = keyof typeof sites;
export type Page = { site?: SiteId; notFound: boolean };

export function resolvePage(host: string, pathname: string): Page {
  const path = pathname.replace(/\/+$/, "") || "/";
  const requestedSite = Object.keys(sites).find(
    (id) => path === `/${id}` || path.startsWith(`/${id}/`),
  ) as SiteId | undefined;
  const hostSite = (Object.keys(sites) as SiteId[]).find((id) => sites[id].host === host);
  const site =
    hostSite ?? requestedSite ?? (path === "/test" ? "das-profiteam" : undefined);
  const home =
    site && (path === `/${site}` || (hostSite ? path === "/" : path === "/test"));
  return { site, notFound: !home };
}

export function Site({ site, notFound }: Page) {
  const { Layout, Home } = site ? sites[site] : {};
  return (
    <RootLayout>
      {Layout && Home ? (
        <Layout>{notFound ? <NotFound /> : <Home />}</Layout>
      ) : (
        <NotFound />
      )}
    </RootLayout>
  );
}

export function SiteHead({ site, notFound }: Page) {
  const metadata = site && sites[site].metadata;

  return (
    <>
      <title>
        {notFound ? "404 – Seite nicht gefunden" : metadata && metadata.title}
      </title>
      <meta name="robots" content={notFound ? "noindex" : "index, follow"} />
      <meta name="theme-color" content="#1b98e8" />
      <meta name="author" content="Konrad Guzek" />
      <meta name="creator" content="Konrad Guzek" />
      <link rel="author" href="https://www.guzek.uk" />
      <link rel="manifest" href="/manifest.json" />
      <link rel="icon" href="/favicon.ico" sizes="48x48" />
      <link rel="icon" href="/icon1.png" sizes="16x16" type="image/png" />
      <link rel="icon" href="/icon2.png" sizes="32x32" type="image/png" />
      <link rel="apple-touch-icon" href="/apple-icon.png" sizes="180x180" />
      {metadata && (
        <>
          <script
            id={UMAMI_SCRIPT_ID}
            defer
            src="https://analytics.guzek.uk/script.js"
            data-website-id={metadata.umamiId}
          />
          {!notFound && <SiteSocialMetadata metadata={metadata} />}
        </>
      )}
    </>
  );
}

function SiteSocialMetadata({ metadata }: { metadata: typeof profiteamMetadata }) {
  const { canonical, description, keywords, openGraph } = metadata;
  const { images } = openGraph;
  const imageUrl = new URL(images.url, canonical).href;
  return (
    <>
      <link rel="canonical" href={canonical} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(",")} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="de_DE" />
      <meta property="og:title" content={openGraph.title} />
      <meta property="og:description" content={openGraph.description} />
      <meta property="og:site_name" content={openGraph.siteName} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:type" content={images.type} />
      <meta property="og:image:alt" content={images.alt} />
      <meta property="og:image:width" content={String(images.width)} />
      <meta property="og:image:height" content={String(images.height)} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={openGraph.title} />
      <meta name="twitter:description" content={openGraph.description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={images.alt} />
    </>
  );
}
