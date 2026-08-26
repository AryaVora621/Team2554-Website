import * as React from "react"

import { cn } from "@/lib/utils"

type PanelProps = React.ComponentProps<"div"> & {
  /** Composition-level tilt in degrees. Hero orbit only: -11 to +9. */
  tilt?: number
  /** Composition-level scale. Hero orbit only: 0.8 to 1.1. */
  scale?: number
}

/**
 * The card. Border is MANDATORY and deliberately not optional.
 *
 * --card against --background measures 1.06:1. There is almost no
 * luminance separation between a panel and the page, so the hairline
 * border is the only thing that makes a surface visible. A borderless
 * panel does not look flat — it disappears. See DESIGN.md rule 2.
 *
 * No shadow. Exactly one element on this site carries a drop shadow
 * (the 2554 tile in the hero) and it is not this one.
 */
export function Panel({ tilt, scale, className, style, ...props }: PanelProps) {
  const transform =
    tilt !== undefined || scale !== undefined
      ? `rotate(${tilt ?? 0}deg) scale(${scale ?? 1})`
      : undefined

  return (
    <div
      className={cn("bg-card rounded-xl border p-5", className)}
      style={transform ? { transform, ...style } : style}
      {...props}
    />
  )
}
