// Build-time prerender.
//
// Runs after `vite build` (client) and `vite build --ssr` (server):
//   1. loads dist/index.html — the client template with hashed assets
//   2. renders every route through src/entry-server.tsx
//   3. writes dist/<route>/index.html with the markup in #root and the
//      route's title/description/canonical/OG/JSON-LD in <head>
//   4. writes sitemap.xml from the same route table
//
// Vercel serves a matching file before it applies the SPA rewrite, so
// /about returns dist/about/index.html and only unknown paths fall
// through to the bare template (copied to 404.html by the build).

import { mkdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const serverDir = path.join(dist, "server")

const template = await readFile(path.join(dist, "index.html"), "utf8")
const { render, routeKeys, routes } = await import(
  pathToFileURL(path.join(serverDir, "entry-server.js")).href
)

const SITE_URL = "https://jpsrobotics2554.org"
const today = new Date().toISOString().slice(0, 10)

for (const key of routeKeys) {
  const { html, head } = render(key)
  const page = template
    .replace("<!--seo-head-->", head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)

  const route = routes[key].path
  const outDir = route === "/" ? dist : path.join(dist, route.slice(1))
  await mkdir(outDir, { recursive: true })
  await writeFile(path.join(outDir, "index.html"), page)
  // Also as a flat file: Vercel's cleanUrls serves /about from about.html
  // (and redirects /about.html to /about); the directory form covers
  // hosts that resolve /about to about/index.html instead.
  if (route !== "/") await writeFile(path.join(dist, route.slice(1) + ".html"), page)
  console.log(`prerendered ${route.padEnd(10)} → ${path.relative(root, path.join(outDir, "index.html"))}`)
}

// Unknown routes get the bare template with the home metadata so a
// 404 still unfurls with a title instead of an empty card.
const fallback = template.replace("<!--seo-head-->", render("home").head)
await writeFile(path.join(dist, "404.html"), fallback)

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${routeKeys
  .map((key) => {
    const r = routes[key]
    const loc = r.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${r.path}`
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
    <image:image>
      <image:loc>${SITE_URL}/og-image.jpg</image:loc>
    </image:image>
  </url>`
  })
  .join("\n")}
</urlset>
`
await writeFile(path.join(dist, "sitemap.xml"), sitemap)
console.log("wrote sitemap.xml")

// The SSR bundle is a build tool, not a deliverable.
await rm(serverDir, { recursive: true, force: true })
