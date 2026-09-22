import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router-dom"

import { AppShell } from "./App"
import { headTags, routes, type RouteKey } from "./lib/seo"

/**
 * Build-time prerender entry. `scripts/prerender.mjs` calls `render`
 * once per route and writes the result into dist/<route>/index.html,
 * so every page ships as real HTML: crawlers, AI bots, link
 * unfurlers, and visitors with slow connections all get the content
 * before a byte of JavaScript runs. The client then hydrates it.
 */
export function render(key: RouteKey) {
  const html = renderToString(
    <StaticRouter location={routes[key].path}>
      <AppShell />
    </StaticRouter>
  )
  return { html, head: headTags(key) }
}

export const routeKeys = Object.keys(routes) as RouteKey[]
export { routes }
