import * as React from "react"
import { ImagePlus } from "lucide-react"

import { cn } from "@/lib/utils"

type ImageSlotProps = {
  /** Provide a URL/import to show a real image; omit to show the placeholder. */
  src?: string
  alt?: string
  /** Accent color, e.g. "var(--c-blue)". Falls back to the brand accent. */
  accent?: string
  /** e.g. "aspect-square", "aspect-video", "aspect-[3/4]". */
  aspect?: string
  /** Big glyph shown centered on the placeholder (initials, etc.). */
  label?: React.ReactNode
  /** Small icon element for the placeholder (defaults to ImagePlus). */
  icon?: React.ReactNode
  rounded?: string
  className?: string
}

/**
 * A place to drop an image later. With `src` it renders the photo; without it,
 * a tinted, on-brand placeholder that still looks intentional.
 */
export function ImageSlot({
  src,
  alt = "",
  accent,
  aspect = "aspect-video",
  label,
  icon,
  rounded = "rounded-xl",
  className,
}: ImageSlotProps) {
  return (
    <div
      className={cn("img-slot flex items-center justify-center", aspect, rounded, className)}
      style={accent ? ({ ["--accent"]: accent } as React.CSSProperties) : undefined}
    >
      {src ? (
        <img src={src} alt={alt} loading="lazy" />
      ) : label ? (
        <span className="relative mono text-2xl font-semibold accent-text">{label}</span>
      ) : (
        <span className="relative accent-text opacity-80">{icon ?? <ImagePlus className="size-6" />}</span>
      )}
    </div>
  )
}
