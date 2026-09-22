import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Cross-fades between two icons instead of swapping them in and out
 * of the DOM. Both stay mounted, one absolutely positioned over the
 * other, and the active one animates in on opacity, scale and blur.
 *
 * The label beside the icon ("Copied" / "Copy code") carries the
 * state on its own; the motion is a garnish, never the only cue.
 */
export function IconSwap({
  active,
  on,
  off,
  className,
}: {
  /** True shows `on`, false shows `off`. */
  active: boolean
  on: React.ReactNode
  off: React.ReactNode
  className?: string
}) {
  const layer = (shown: boolean) =>
    cn(
      "grid place-items-center transition-[opacity,scale,filter] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
      shown ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-25 blur-[4px]"
    )

  return (
    <span className={cn("relative grid size-4 place-items-center", className)}>
      <span aria-hidden={!active} className={cn("absolute inset-0", layer(active))}>
        {on}
      </span>
      <span aria-hidden={active} className={layer(!active)}>
        {off}
      </span>
    </span>
  )
}
