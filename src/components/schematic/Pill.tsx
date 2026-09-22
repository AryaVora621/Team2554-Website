import * as React from "react"

import { cn } from "@/lib/utils"

type PillProps = React.ComponentProps<"span"> & {
  variant?: "default" | "tag" | "up" | "down"
}

/**
 * Metadata chip. Rounded-full, hairline, 12px sentence-case sans —
 * never micro-caps mono (DESIGN.md, Type).
 *
 * `up` / `down` must never be the sole signal — always render a sign
 * or arrow inside them.
 */
export function Pill({ variant = "default", className, ...props }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs leading-5",
        variant === "default" && "bg-secondary text-muted-foreground border",
        variant === "tag" && "bg-secondary text-foreground border font-semibold",
        variant === "up" && "text-up font-semibold",
        variant === "down" && "text-down font-semibold",
        className
      )}
      {...props}
    />
  )
}
