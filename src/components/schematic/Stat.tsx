import * as React from "react"

import { cn } from "@/lib/utils"

type StatProps = {
  label: string
  value: React.ReactNode
  /** Small unit set beside the value, e.g. "lb", "sec". */
  unit?: string
  /** Signed delta text. Always include the sign or an arrow. */
  delta?: string
  direction?: "up" | "down" | "neutral"
  /** Optional graphic rendered between the label and the value. */
  chart?: React.ReactNode
  className?: string
}

/**
 * Numeral-first block. Content only — Stat NEVER draws a border.
 * Wrap it in a <Panel> when it needs a surface. One Panel may hold
 * several Stats.
 *
 *   CYCLE TIME          <- mono label
 *   ▁▃▅▇               <- optional chart
 *   4.8 sec   −1.2s     <- value + delta share one baseline
 */
export function Stat({
  label,
  value,
  unit,
  delta,
  direction = "neutral",
  chart,
  className,
}: StatProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <span className="eyebrow">{label}</span>
      {chart ? <div className="mt-2.5">{chart}</div> : null}
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <span className="tabular text-[1.375rem] leading-none font-bold tracking-tight">
          {value}
          {unit ? <span className="text-muted-foreground ml-1 text-xs">{unit}</span> : null}
        </span>
        {delta ? (
          <span
            className={cn(
              "text-[0.7rem] font-semibold",
              direction === "up" && "text-up",
              direction === "down" && "text-down",
              direction === "neutral" && "text-muted-foreground"
            )}
          >
            {delta}
          </span>
        ) : null}
      </div>
    </div>
  )
}
