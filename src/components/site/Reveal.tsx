import * as React from "react"

import { cn } from "@/lib/utils"

type RevealProps = React.ComponentProps<"div"> & { delay?: number }

/** Content is revealed no matter what after this long. */
const FAILSAFE_MS = 1200

/**
 * Subtle one-time fade-up when scrolled into view.
 *
 * Two guards, because "hide until observed" fails in more ways than it
 * looks. The pre-redesign site had neither, and every section below the
 * fold was invisible to screenshots, print, and link-preview bots.
 *
 *   1. `.reveal-armed` is set on <html> only after mount, so with no JS
 *      at all nothing is ever hidden.
 *   2. A failsafe timer reveals regardless after FAILSAFE_MS, so a
 *      viewport that never scrolls (screenshot, print, headless crawler)
 *      still ends up with visible content.
 *
 * The observer is the fast path, not the only path.
 */
export function Reveal({ delay = 0, className, style, children, ...props }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [inView, setInView] = React.useState(false)

  React.useEffect(() => {
    document.documentElement.classList.add("reveal-armed")
  }, [])

  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    )
    obs.observe(el)

    const failsafe = window.setTimeout(() => {
      setInView(true)
      obs.disconnect()
    }, FAILSAFE_MS)

    return () => {
      window.clearTimeout(failsafe)
      obs.disconnect()
    }
  }, [])

  return (
    <div
      ref={ref}
      className={cn("reveal", inView && "in", className)}
      style={{ transitionDelay: inView ? `${delay}ms` : undefined, ...style }}
      {...props}
    >
      {children}
    </div>
  )
}
