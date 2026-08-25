import * as React from "react"

import { Reveal } from "@/components/site/Reveal"
import { cn } from "@/lib/utils"

type SectionHeaderProps = {
  index: string
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  /** Section hue, e.g. "var(--c-blue)". */
  accent?: string
  className?: string
}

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
          <span
            className="h-px w-6"
            style={{ background: accent ?? "var(--primary)" }}
          />
          {eyebrow}
        </p>
        <h2 className="section-title mt-4 text-3xl font-semibold text-balance sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-muted-foreground text-pretty">{description}</p>
        ) : null}
      </Reveal>
      {action ? <Reveal delay={80} className="shrink-0">{action}</Reveal> : null}
    </div>
  )
}
