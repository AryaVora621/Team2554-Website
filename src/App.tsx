import { Nav } from "@/components/site/Nav"
import { Hero } from "@/components/site/Hero"
import { About } from "@/components/site/About"
import { Season } from "@/components/site/Season"
import { Events } from "@/components/site/Events"
import { Team } from "@/components/site/Team"
import { Sponsors } from "@/components/site/Sponsors"
import { Press } from "@/components/site/Press"
import { Join } from "@/components/site/Join"
import { Footer } from "@/components/site/Footer"

export function App() {
  return (
    <div className="min-h-svh">
      <Nav />
      <main>
        <Hero />
        <About />
        <Season />
        <Events />
        <Team />
        <Sponsors />
        <Press />
        <Join />
      </main>
      <Footer />
    </div>
  )
}

export default App
