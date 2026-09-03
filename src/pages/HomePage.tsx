import { Events } from "@/components/site/Events"
import { Hero } from "@/components/site/Hero"
import { Impact } from "@/components/site/Impact"
import { Join } from "@/components/site/Join"
import { Robot } from "@/components/site/Robot"
import { Sponsors } from "@/components/site/Sponsors"

/**
 * The front page, in the order a visitor needs it:
 *
 *   Hero    who we are
 *   Impact  why it matters      ← the thing people should leave with
 *   Robot   what we build
 *   Events  what we run         ← a strip, not a screen
 *   Sponsors / Join
 *
 * The board, the subteams, the season arc, and the press coverage each
 * have their own page. Putting all of them here is what made the old
 * front page a scroll with no argument in it.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <Impact />
      <Robot />
      <Events />
      <Sponsors />
      <Join />
    </>
  )
}
