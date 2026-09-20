import * as React from "react"
import { TriangleAlert } from "lucide-react"

import { tryouts } from "@/data/site"

const TRYOUTS_END = tryouts.deadline.getTime()

function getTimeLeft() {
  const remaining = Math.max(0, TRYOUTS_END - Date.now())

  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
    seconds: Math.floor((remaining / 1_000) % 60),
    ended: remaining === 0,
  }
}

function Countdown() {
  const [timeLeft, setTimeLeft] = React.useState(getTimeLeft)

  React.useEffect(() => {
    const interval = window.setInterval(() => setTimeLeft(getTimeLeft()), 1_000)
    return () => window.clearInterval(interval)
  }, [])

  if (timeLeft.ended) return <span className="tryouts-countdown">Tryouts closed</span>

  return (
    <span
      className="tryouts-countdown"
      aria-label={`${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, and ${timeLeft.seconds} seconds until tryouts end`}
    >
      <span>{String(timeLeft.days).padStart(2, "0")}D</span>
      <span>{String(timeLeft.hours).padStart(2, "0")}H</span>
      <span>{String(timeLeft.minutes).padStart(2, "0")}M</span>
      <span>{String(timeLeft.seconds).padStart(2, "0")}S</span>
    </span>
  )
}

function Caution() {
  return <TriangleAlert className="tryouts-caution" strokeWidth={2.25} aria-hidden="true" />
}

/* Every part carries its own caution mark, so the warning reads no matter
   where the ticker has scrolled to. Claims match the Join section and
   data/site.ts — nothing new is asserted here. */
const PARTS = [
  "Tryouts are live",
  "Join the team",
  "All JPS students",
  "Build a robot in six weeks",
  `Ends ${tryouts.deadlineLabel}`,
]

function TickerMessage({ hidden = false }: { hidden?: boolean }) {
  return (
    <span className="tryouts-message" aria-hidden={hidden || undefined}>
      {PARTS.map((part) => (
        <span className="tryouts-part" key={part}>
          <Caution />
          <span>{part}</span>
        </span>
      ))}
      <span className="tryouts-part">
        <Caution />
        <Countdown />
      </span>
    </span>
  )
}

export function TryoutsBanner() {
  return (
    <aside className="tryouts-banner" aria-label={`Tryouts are live and end ${tryouts.deadlineLabel}`}>
      <div className="tryouts-ticker">
        <div className="tryouts-track">
          <TickerMessage />
          <TickerMessage hidden />
        </div>
      </div>
    </aside>
  )
}
