import * as React from "react"

import { Reveal } from "@/components/site/Reveal"

type PageHeaderProps = {
  eyebrow: string
  title: React.ReactNode
  description?: React.ReactNode
  /** Section hue, e.g. sectionColor.team. Colours the rule only. */
  accent?: string
  children?: React.ReactNode
}

/**
 * Masthead for a subpage.
 *
 * Deliberately NOT SectionHeader. Section headers carry an index
 * numeral because they are one of a numbered run down the front page;
 * a page has nothing to be numbered against, so the numeral is
 * dropped and the type steps up a size instead.
 */
export function PageHeader({ eyebrow, title, description, accent, children }: PageHeaderProps) {
  return (
    <div
      className="border-b"
      style={accent ? ({ ["--accent"]: accent } as React.CSSProperties) : undefined}
    >
      <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <Reveal className="max-w-3xl">
          <p className="eyebrow flex items-center gap-2.5">
            <span className="accent-rule h-px w-6" />
            {eyebrow}
          </p>
          <h1 className="text-display mt-5 text-[clamp(2.1rem,6.5vw,3.75rem)]">{title}</h1>
          {description ? (
            <p className="text-muted-foreground mt-6 text-lg text-pretty">{description}</p>
          ) : null}
        </Reveal>
        {children ? <Reveal delay={80}>{children}</Reveal> : null}
      </div>
    </div>
  )
}
