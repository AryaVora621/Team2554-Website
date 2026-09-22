import { cn } from "@/lib/utils"

type RailProps = {
  /**
   * Horizontal inset from the parent's edges. MUST be large enough that
   * the rail clears the text column.
   *
   *   container 1120px + 24px gutters
   *   viewport < ~1168px ─▶ container is gutter-bound
   *                      ─▶ a rail "at the edge" lands ON the text
   *
   * Default 0 is only safe when the parent is itself inset.
   */
  inset?: number
  className?: string
}

/**
 * Container-edge hairlines with 45°-rotated diamond terminals.
 *
 *   ◇──────────────────◇
 *   │                  │   <- 1px hairlines, absolutely positioned
 *   │   (content)      │      siblings. Rail is NOT a wrapper and
 *   │                  │      never participates in layout.
 *   ◇──────────────────◇
 *
 * Hidden below sm (640px) — the gutters get too tight for it to read
 * as intentional. Decorative, so aria-hidden.
 */
export function Rail({ inset = 0, className }: RailProps) {
  const node =
    "absolute size-[7px] -translate-x-1/2 rotate-45 border bg-background"

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-y-0 hidden sm:block", className)}
      style={{ left: inset, right: inset }}
    >
      <span className="bg-border absolute inset-y-0 left-0 w-px">
        <i className={cn(node, "-top-1 left-0")} />
        <i className={cn(node, "-bottom-1 left-0")} />
      </span>
      <span className="bg-border absolute inset-y-0 right-0 w-px">
        <i className={cn(node, "-top-1 left-0")} />
        <i className={cn(node, "-bottom-1 left-0")} />
      </span>
    </div>
  )
}
