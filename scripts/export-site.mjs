import { access, cp, mkdir, readdir } from "node:fs/promises";

const site = process.argv[2];
if (site !== "das-profiteam" && site !== "traum-bad") {
  console.error("Usage: pnpm export:site <das-profiteam|traum-bad>");
  process.exit(1);
}

const dist = new URL("../dist/", import.meta.url);
const pages = new URL(`${site}/`, dist);
const homepage = new URL("index.html", pages);
const notFound = new URL("404.html", pages);
const assets = new URL("assets/", dist);
const output = new URL(`standalone/${site}/`, dist);

try {
  await Promise.all([access(homepage), access(notFound), access(assets)]);
} catch {
  console.error("Static build missing. Run pnpm build before exporting a site.");
  process.exit(1);
}

const pageEntries = new Set(["404.html", "das-profiteam", "traum-bad", "standalone"]);
const shared = (await readdir(dist)).filter((name) => !pageEntries.has(name));
await mkdir(output, { recursive: true });
await Promise.all([
  ...shared.map((name) =>
    cp(new URL(name, dist), new URL(name, output), { recursive: true }),
  ),
  cp(homepage, new URL("index.html", output)),
  cp(notFound, new URL("404.html", output)),
]);

console.log(`Static document root: dist/standalone/${site}/`);
