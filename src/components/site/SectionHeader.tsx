import * as React from "react"

import { Reveal } from "@/components/site/Reveal"
import { cn } from "@/lib/utils"

type SectionHeaderProps = {
  index: string
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  /** Section hue, e.g. sectionColor.about. Colours the index + rule only. */
  accent?: string
  className?: string
}

/**
 * Section masthead.
 *
 *   01 ──── ABOUT THE TEAM        <- index + rule take the section hue
 *   Four subteams, one robot.     <- title stays foreground
 *   Supporting line.              <- body stays muted
 *
 * The accent is deliberately confined to the index numeral and the short
 * rule. Title and body never take it — the hue marks WHERE you are, it
 * does not decorate the content.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
  accent,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn("flex flex-wrap items-end justify-between gap-6", className)}
      style={accent ? ({ ["--accent"]: accent } as React.CSSProperties) : undefined}
    >
      <Reveal className="max-w-2xl">
        <p className="eyebrow flex items-center gap-2.5">
          <span className="accent-text font-semibold">{index}</span>
          <span className="accent-rule h-px w-6" />
          {eyebrow}
        </p>
        <h2 className="section-title mt-4 text-3xl sm:text-4xl">{title}</h2>
        {description ? (
          <p className="text-muted-foreground mt-4 text-pretty">{description}</p>
        ) : null}
      </Reveal>
      {action ? <Reveal delay={80} className="shrink-0">{action}</Reveal> : null}
    </div>
  )
}
