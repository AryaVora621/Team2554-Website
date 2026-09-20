import { About } from "@/components/site/About"
import { Events } from "@/components/site/Events"
import { Hero } from "@/components/site/Hero"
import { Impact } from "@/components/site/Impact"
import { Robot } from "@/components/site/Robot"
import { Sponsors } from "@/components/site/Sponsors"

/**
 * The front page, in the order a visitor needs it:
 *
 *   Hero    identity
 *   About   who we are
 *   Impact  why it matters      ← the thing people should leave with
 *   Robot   what we build
 *   Events  what we run         ← a strip, not a screen
 *   Sponsors
 *
 * The board and press coverage each have their own page. Keeping those
 * off the home page prevents it becoming a scroll with no argument.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Impact />
      <Robot />
      <Events />
      <Sponsors />
    </>
  )
}
