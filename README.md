# Gerpol Websites

## Introduction

This project contains two websites for a home renovation company. They share React components, Tailwind styles and static assets.

- [Das Profiteam](https://das-profiteam-berlin.de)
- [Traum Bad](https://traum-bad-berlin.de)

## Development

Use Node.js 24 and pnpm 12. Run `pnpm install --frozen-lockfile` and `pnpm dev`, then open [Das Profiteam](http://localhost:3000/das-profiteam) or [Traum Bad](http://localhost:3000/traum-bad).

`pnpm build` creates the deployable `dist/` directory, with prerendered HTML for both homepages and their 404 pages, shared JavaScript and CSS, and responsive WebP images. React hydrates the prerendered pages to enable the gallery and contact UI. `pnpm preview` serves the build at `/das-profiteam/` and `/traum-bad/`.

Run `pnpm types:check`, `pnpm lint`, `pnpm format:check` and `pnpm knip` before opening a pull request. Knip checks for unused files, exports and dependencies in CI.

## Deployment

### GitHub Pages

`.github/workflows/cd.yml` builds and verifies the standalone Das Profiteam export on pull requests, then publishes it to GitHub Pages on pushes to `main`. It can also be run manually from `main`. The workflow follows the CD structure used in [website](https://github.com/kguzek/website/blob/main/.github/workflows/cd.yml) and [kuma-manager](https://github.com/kguzek/kuma-manager/blob/main/.github/workflows/cd.yml).

Repository Settings → Pages must use **GitHub Actions** with the custom domain `das-profiteam-berlin.de`. Only `dist/standalone/das-profiteam/` is uploaded, including its prerendered homepage, site-specific 404 page and `CNAME`; no deployment secrets are required. The workflow rejects a different domain or repository subpath because assets use root-relative URLs. Traum Bad is not published by this workflow and needs a separate static host or Pages repository.

### Combined nginx deployment

Run `docker compose up -d --build` to serve the static build over nginx on port 3000. You can set `GERPOL_PORT` to change the published host port. No application or analytics secrets are required at build time or runtime.

Forward the public domains to that port, preserving the original `Host` header. nginx selects the appropriate site at `/`, retains its prefixed homepage URL, serves site-specific 404s, and redirects the two `www` hostnames to the canonical HTTPS domains. For a local routing check:

```sh
curl -H 'Host: traum-bad-berlin.de' http://localhost:3000/
curl -H 'Host: das-profiteam-berlin.de' http://localhost:3000/
```

### Deploy either site by itself

After `pnpm build`, run `pnpm export:site das-profiteam` or `pnpm export:site traum-bad`. The respective `dist/standalone/<site>/` folder is a complete static document root, including the site's own `index.html`, `404.html`, and its JS, CSS and images. Point a static host or nginx `root` at that folder and configure `/404.html` as the error page. If replacing the combined nginx deployment, redirect that site's old prefixed homepage URL to `/`.

## Contact form

The contact form validates and stages attachments in the browser. At submission it displays an unavailable message and records `contact-form-unavailable` in the site's existing Umami project. If the submission includes attachments, it also records `attachment-upload-unavailable`. The events include only the attachment count, without form fields or file details. The existing Cloudflare widget still renders in the form, but submission does not depend on it. The phone and email links remain available.

## Copyright

SPDX-License-Identifier: MIT

Gerpol Websites

Copyright © 2025 Konrad Guzek, Gerpol Consulting UG

The source code of this application is released under the MIT license.

> [!IMPORTANT]
> This project includes copyrighted materials such as brand names and logos, which are not covered by the MIT License. These elements are protected by copyright and trademark laws and may not be used without explicit permission from Gerpol Consulting UG. For inquiries regarding the use of these materials, please contact <konrad@guzek.uk>.
