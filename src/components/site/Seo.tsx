import * as React from "react"

import {
  OG_IMAGE,
  SITE_NAME,
  absolute,
  jsonLdString,
  routes,
  type RouteKey,
} from "@/lib/seo"

/**
 * Keeps <head> in step with the current route on the client.
 *
 * The prerender writes the same tags into each page's static HTML, so
 * a crawler never depends on this running. This only matters after a
 * client-side navigation, where the document head would otherwise
 * still describe the page the visitor arrived on. It renders nothing.
 */
export function Seo({ page }: { page: RouteKey }) {
  React.useEffect(() => {
    const r = routes[page]
    const url = absolute(r.path)
    const img = absolute(OG_IMAGE.path)

    document.title = r.title

    const set = (selector: string, attrs: Record<string, string>) => {
      let el = document.head.querySelector<HTMLElement>(selector)
      if (!el) {
        el = document.createElement(selector.startsWith("link") ? "link" : "meta")
        document.head.appendChild(el)
      }
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
    }

    set('meta[name="description"]', { name: "description", content: r.description })
    set('link[rel="canonical"]', { rel: "canonical", href: url })
    set('meta[property="og:type"]', { property: "og:type", content: "website" })
    set('meta[property="og:site_name"]', { property: "og:site_name", content: SITE_NAME })
    set('meta[property="og:locale"]', { property: "og:locale", content: "en_US" })
    set('meta[property="og:url"]', { property: "og:url", content: url })
    set('meta[property="og:title"]', { property: "og:title", content: r.title })
    set('meta[property="og:description"]', { property: "og:description", content: r.description })
    set('meta[property="og:image"]', { property: "og:image", content: img })
    set('meta[property="og:image:width"]', { property: "og:image:width", content: String(OG_IMAGE.width) })
    set('meta[property="og:image:height"]', { property: "og:image:height", content: String(OG_IMAGE.height) })
    set('meta[property="og:image:alt"]', { property: "og:image:alt", content: OG_IMAGE.alt })
    set('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" })
    set('meta[name="twitter:title"]', { name: "twitter:title", content: r.title })
    set('meta[name="twitter:description"]', { name: "twitter:description", content: r.description })
    set('meta[name="twitter:image"]', { name: "twitter:image", content: img })
    set('meta[name="twitter:image:alt"]', { name: "twitter:image:alt", content: OG_IMAGE.alt })

    let ld = document.getElementById("ld-json")
    if (!ld) {
      ld = document.createElement("script")
      ld.id = "ld-json"
      ld.setAttribute("type", "application/ld+json")
      document.head.appendChild(ld)
    }
    ld.textContent = jsonLdString(page)
  }, [page])

  return null
}
