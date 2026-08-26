import * as React from "react"

import { cn } from "@/lib/utils"

type PillProps = React.ComponentProps<"span"> & {
  variant?: "default" | "tag" | "up" | "down"
}

/**
 * Metadata chip. Rounded-full, hairline, 11-12px.
 *
 * `up` / `down` carry the only chroma in the system, and they must never
 * be the sole signal — always render a sign or arrow inside them.
 */
export function Pill({ variant = "default", className, ...props }: PillProps) {
  return (
    <span
      className={cn(
        "mono inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.6875rem] leading-5",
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
