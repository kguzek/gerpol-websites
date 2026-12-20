import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import sharp from "sharp";
import { defineConfig } from "vite";

const publicDir = new URL("./public/", import.meta.url);
const imageWidths = [320, 480, 640, 960, 1280, 1920, 2560];
const imagesId = "\0virtual:site-images";

function siteImages(): Plugin {
  return {
    name: "site-images",
    resolveId(id) {
      if (id === "virtual:site-images") return imagesId;
    },
    async load(id) {
      if (id !== imagesId) return;

      const paths = (await readdir(new URL("images/", publicDir), { recursive: true }))
        .filter((name) => /\.jpe?g$/i.test(name))
        .sort();
      const manifest: Record<string, unknown> = {};

      for (const path of paths) {
        const url = `/images/${path}`;
        const source = await readFile(new URL(`images/${path}`, publicDir));
        const {
          autoOrient: { width, height },
        } = await sharp(source).metadata();

        if (this.environment.mode === "dev") {
          manifest[url] = { src: url, width, height };
          continue;
        }

        const widths = [...new Set(imageWidths.map((size) => Math.min(size, width)))];
        const hash = createHash("sha256").update(source).digest("hex").slice(0, 12);
        const variants = [];
        for (const size of widths) {
          const fileName = `assets/photo-${hash}-${size}.webp`;
          if (this.environment.name === "client") {
            const optimized = await sharp(source)
              .autoOrient()
              .resize(size)
              .webp()
              .toBuffer();
            this.emitFile({ type: "asset", fileName, source: optimized });
          }
          variants.push(`/${fileName} ${size}w`);
        }

        manifest[url] = {
          src: variants.at(-1)?.split(" ")[0],
          srcSet: variants.join(", "),
          width,
          height,
        };
      }

      return `export default ${JSON.stringify(manifest)}`;
    },
  };
}

function staticDevPages(): Plugin {
  return {
    name: "static-dev-pages",
    configureServer(server) {
      return () => {
        server.middlewares.use(async (req, res, next) => {
          const accept = req.headers.accept;
          if (
            (req.method !== "GET" && req.method !== "HEAD") ||
            (accept && !accept.includes("text/html") && !accept.includes("*/*"))
          ) {
            return next();
          }
          const url = new URL(
            req.originalUrl ?? req.url ?? "/",
            `http://${req.headers.host ?? "localhost"}`,
          );
          try {
            const { resolvePage, render } = await server.ssrLoadModule(
              "/src/entry-server.tsx",
            );
            const page = resolvePage(url.hostname, url.pathname);
            const template = await readFile(
              new URL("./index.html", import.meta.url),
              "utf8",
            );
            const html = await server.transformIndexHtml(url.pathname, template);
            res.statusCode = page.notFound ? 404 : 200;
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(render(html, page));
          } catch (error) {
            if (error instanceof Error) server.ssrFixStacktrace(error);
            next(error);
          }
        });
      };
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  appType: "mpa",
  build: { copyPublicDir: !isSsrBuild },
  esbuild: { jsx: "automatic" },
  plugins: [siteImages(), staticDevPages()],
  resolve: { alias: { "@": resolve(import.meta.dirname, "src") } },
  server: { allowedHosts: ["das-profiteam-berlin.de", "traum-bad-berlin.de"] },
}));
