import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

import { pages, render } from "../.prerender/entry-server.js";

const dist = new URL("../dist/", import.meta.url);
const templatePath = new URL("index.html", dist);
const template = await readFile(templatePath, "utf8");

for (const [file, page] of Object.entries(pages)) {
  const path = new URL(file, dist);
  await mkdir(new URL(join(dirname(file), "/"), dist), { recursive: true });
  await writeFile(path, render(template, page));
}

await rm(templatePath);
await rm(new URL("../.prerender/", import.meta.url), { recursive: true });
