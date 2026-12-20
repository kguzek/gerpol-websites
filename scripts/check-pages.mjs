import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { test } from "node:test";

const root = new URL("../dist/standalone/das-profiteam/", import.meta.url);

test("Pages publishes the standalone Das Profiteam document root", async () => {
  const home = await readFile(new URL("index.html", root), "utf8");
  assert.match(home, /Unsere Leistungen/);
  assert.match(home, /Kontakt aufnehmen/);
  assert.ok(home.includes('rel="canonical" href="https://das-profiteam-berlin.de"'));
  assert.ok(home.includes('data-website-id="586cb49b-d30f-4223-90e3-9e3a345f9685"'));
  assert.doesNotMatch(home, /Seniorengerechte Badezimmer/);

  const notFound = await readFile(new URL("404.html", root), "utf8");
  assert.match(notFound, /404 Seite nicht gefunden/);
  assert.match(notFound, /name="robots" content="noindex"/);

  const assets = [...home.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(
    ([, path]) => path,
  );
  for (const extension of [".css", ".js", ".webp"]) {
    assert.ok(assets.some((path) => path.endsWith(extension)));
  }
  for (const path of new Set(assets)) {
    await access(new URL(`.${path}`, root));
  }
  assert.equal(
    (await readFile(new URL("CNAME", root), "utf8")).trim(),
    "das-profiteam-berlin.de",
  );
  for (const path of ["das-profiteam/", "traum-bad/", "standalone/"]) {
    await assert.rejects(access(new URL(path, root)), { code: "ENOENT" });
  }
});
