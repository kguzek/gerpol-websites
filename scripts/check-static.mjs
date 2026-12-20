import assert from "node:assert/strict";
import { request } from "node:http";
import { test } from "node:test";

const origin = process.argv[2] ?? "http://localhost:3000";

function get(path, host) {
  return new Promise((resolve, reject) => {
    request(new URL(path, origin), { headers: { Host: host } }, (response) => {
      const body = [];
      response.on("data", (chunk) => body.push(chunk));
      response.on("end", () =>
        resolve({
          status: response.statusCode,
          headers: response.headers,
          body: Buffer.concat(body).toString("utf8"),
        }),
      );
      response.on("error", reject);
    })
      .on("error", reject)
      .end();
  });
}

const sites = [
  ["das-profiteam", /Unsere Leistungen/, "586cb49b-d30f-4223-90e3-9e3a345f9685"],
  ["traum-bad", /Seniorengerechte Badezimmer/, "c8d22e90-35e4-4ffa-9c01-ee80aaa2954a"],
];

for (const [site, heading, analyticsId] of sites) {
  const host = `${site}-berlin.de`;

  test(`${host} serves prerendered HTML and its linked assets`, async () => {
    const home = await get("/", host);
    assert.equal(home.status, 200);
    assert.match(home.body, heading);
    assert.match(home.body, /Kontakt aufnehmen/);
    assert.ok(home.body.includes(`rel="canonical" href="https://${host}"`));
    assert.ok(home.body.includes(`data-website-id="${analyticsId}"`));
    assert.match(
      home.body,
      /<script id="umami-tracker"[^>]+src="https:\/\/analytics\.guzek\.uk\/script\.js"/,
    );
    assert.doesNotMatch(home.body, /id="umami"/);

    const assets = [...home.body.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(
      ([, path]) => path,
    );
    for (const extension of [".css", ".js", ".webp"]) {
      const asset = assets.find((path) => path.endsWith(extension));
      assert.ok(asset, `Missing linked ${extension} asset`);
      const result = await get(asset, host);
      assert.equal(result.status, 200);
      assert.match(result.headers["cache-control"], /immutable/);
    }
    assert.equal((await get(`/${site}/`, host)).body, home.body);
  });

  test(`${host} serves a local 404 page and redirects its www hostname`, async () => {
    const missing = await get("/falsche-seite", host);
    assert.equal(missing.status, 404);
    assert.match(missing.body, /404 Seite nicht gefunden/);
    assert.ok(missing.body.includes(`data-website-id="${analyticsId}"`));
    assert.match(missing.body, /name="robots" content="noindex"/);

    const redirect = await get("/test?example=1", `www.${host}`);
    assert.equal(redirect.status, 308);
    assert.equal(redirect.headers.location, `https://${host}/test?example=1`);
  });
}

test("shared public files and removed server endpoints", async () => {
  const host = "traum-bad-berlin.de";
  const pdf = await get("/KfW-Foerderung_455_m_Links_Maerz_2017.pdf", host);
  assert.equal(pdf.status, 200);
  assert.equal(pdf.headers["content-type"], "application/pdf");

  const manifest = await get("/manifest.json", host);
  assert.equal(manifest.status, 200);
  assert.ok(JSON.parse(manifest.body).icons.length);

  const upload = await get("/api/uploadshad", host);
  assert.equal(upload.status, 404);
});

test("local previews have deterministic routes without a recognized hostname", async () => {
  const unknown = "localhost";
  const root = await get("/", unknown);
  assert.equal(root.status, 404);
  assert.match(root.body, /404 Seite nicht gefunden/);
  assert.doesNotMatch(root.body, /data-website-id/);

  for (const [site, heading, analyticsId] of sites) {
    const preview = await get(`/${site}/`, unknown);
    assert.equal(preview.status, 200);
    assert.match(preview.body, heading);
    assert.ok(preview.body.includes(`data-website-id="${analyticsId}"`));

    const missing = await get(`/${site}/falsche-seite`, unknown);
    assert.equal(missing.status, 404);
    assert.ok(missing.body.includes(`data-website-id="${analyticsId}"`));
  }
  assert.match((await get("/test", unknown)).body, /Unsere Leistungen/);
});
