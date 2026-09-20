import * as React from "react"
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom"

import { Nav } from "@/components/site/Nav"
import { Footer } from "@/components/site/Footer"
import { TryoutsBanner } from "@/components/site/TryoutsBanner"
import { AwardsPage } from "@/pages/AwardsPage"
import { HomePage } from "@/pages/HomePage"
import { JoinPage } from "@/pages/JoinPage"
import { PressPage } from "@/pages/PressPage"
import { SponsorsPage } from "@/pages/SponsorsPage"
import { TeamPage } from "@/pages/TeamPage"

/**
 * Route changes reset the scroll position; a route WITH a hash
 * (`/#sponsors`) scrolls to that element instead. Without this the
 * browser keeps the previous page's offset and a subpage opens
 * halfway down.
 */
function ScrollBehaviour() {
  const { pathname, hash } = useLocation()

  React.useEffect(() => {
    if (hash) {
      // The target may not be mounted on the first frame after a
      // cross-page navigation, so try again once the paint lands.
      const scroll = () => document.querySelector(hash)?.scrollIntoView({ block: "start" })
      scroll()
      const id = window.requestAnimationFrame(scroll)
      return () => window.cancelAnimationFrame(id)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollBehaviour />
      <div className="flex min-h-svh flex-col">
        <Nav />
        <TryoutsBanner />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/awards" element={<AwardsPage />} />
            <Route path="/join" element={<JoinPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/press" element={<PressPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            {/* Anything unknown lands on the front page rather than a
                blank screen — this site is small enough not to need a
                dedicated 404. */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
