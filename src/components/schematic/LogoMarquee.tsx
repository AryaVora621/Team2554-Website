import * as React from "react"

import { cn } from "@/lib/utils"

type Logo = { name: string; logo?: string; logoInvert?: boolean }

type LogoMarqueeProps = {
  items: readonly Logo[]
  /** Seconds to travel one track width. Longer = slower. */
  duration?: number
  className?: string
}

/**
 * Continuously scrolling sponsor strip.
 *
 *   ┌─ container (overflow hidden) ────────────┐
 *   │ [A B C D][A B C D] │ [A B C D][A B C D]  │
 *   │ └──── track 1 ────┘ └──── track 2 ────┘  │
 *   └──────────────────────────────────────────┘
 *      ◀── translateX(-50%) = exactly one track
 *
 * Two identical tracks. Travelling -50% lands track 2 exactly where
 * track 1 began, so the reset is invisible.
 *
 * THE THING THAT BREAKS THIS: if one track is narrower than the
 * container, translating a full track width leaves empty space on the
 * right and the loop visibly gaps. Eight sponsors measured 1010px
 * against a 1280px container — a 270px void every pass.
 *
 * So the pass count is measured, not assumed: one pass is rendered and
 * measured, then repeated until a track exceeds the container, re-checked
 * on resize. Hard-coding a repeat count only moves the failure to a wider
 * screen.
 */
export function LogoMarquee({ items, duration = 40, className }: LogoMarqueeProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const passRef = React.useRef<HTMLUListElement>(null)
  const [repeats, setRepeats] = React.useState(1)

  React.useLayoutEffect(() => {
    const container = containerRef.current
    const pass = passRef.current
    if (!container || !pass) return

    const measure = () => {
      const passWidth = pass.scrollWidth / repeats
      if (passWidth <= 0) return
      // +1 so the track always overhangs the container rather than
      // landing flush with it.
      const needed = Math.ceil(container.clientWidth / passWidth) + 1
      setRepeats((r) => (r === needed ? r : needed))
    }

    measure()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(measure)
    ro.observe(container)
    return () => ro.disconnect()
  }, [repeats, items])

  if (items.length === 0) return null

  const pass = items.map((s) => (
    <li key={s.name} className="shrink-0">
      {s.logo ? (
        <img
          src={s.logo}
          alt={s.name}
          height={28}
          loading="lazy"
          className={cn(
            "h-7 w-auto opacity-55 grayscale transition-opacity duration-150 hover:opacity-90",
            s.logoInvert && "invert contrast-[1.35] brightness-110"
          )}
        />
      ) : (
        <span className="text-muted-foreground text-sm font-semibold tracking-tight whitespace-nowrap opacity-70">
          {s.name}
        </span>
      )}
    </li>
  ))

  // A plain function, NOT a nested component. Declaring a component inside
  // render gives React a new type every pass, which remounts the <ul> and
  // restarts the CSS animation on every re-render.
  const renderTrack = (clone: boolean) => (
    <ul
      key={clone ? "clone" : "track"}
      ref={clone ? undefined : passRef}
      aria-hidden={clone || undefined}
      className="flex shrink-0 items-center gap-x-16 pr-16 motion-reduce:flex-wrap motion-reduce:gap-y-6"
    >
      {Array.from({ length: repeats }, (_, i) => (
        <React.Fragment key={i}>
          {/* Only the first pass of the first track is announced. */}
          {i === 0 && !clone ? pass : <span aria-hidden className="contents">{pass}</span>}
        </React.Fragment>
      ))}
    </ul>
  )

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative flex overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]",
        "motion-reduce:[mask-image:none]",
        className
      )}
    >
      <div
        className="flex w-max animate-[marquee_var(--marquee-duration)_linear_infinite] group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  )
}
