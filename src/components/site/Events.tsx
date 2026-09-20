import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { events, sectionColor } from "@/data/site"

/**
 * Outreach events, as a strip.
 *
 * These used to be a featured hero card plus a two-up grid, roughly a
 * full screen of the front page. Events are something the team runs,
 * not the reason it exists — so they get a compact three-across row
 * with no imagery. The photos still live in `events` for whenever
 * these get a page of their own.
 */
export function Events() {
  return (
    <section
      id="events"
      className="border-b"
      style={{ ["--accent"]: sectionColor.events } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeader
          index="04"
          eyebrow="Outreach"
          title="Things we run, open to anyone."
        />

        <div className="mt-12 grid gap-px border-t bg-border sm:grid-cols-3">
          {events.map((e, i) => {
            const Tag = (e.href ? "a" : "div") as React.ElementType
            return (
              <Reveal key={e.name} delay={i * 70} className="bg-background">
                <Tag
                  {...(e.href
                    ? { href: e.href, target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="row-hover flex h-full flex-col px-1 py-7 sm:px-5"
                >
                  <span className="mono accent-chip w-fit rounded-full px-2.5 py-1 text-[0.7rem] tracking-wide uppercase">
                    {e.tag}
                  </span>
                  <h3 className="mt-4 flex items-center gap-2 text-lg font-semibold tracking-tight">
                    {e.name}
                    {e.href ? (
                      <ArrowUpRight className="size-4 text-muted-foreground" />
                    ) : null}
                  </h3>
                  <p className="mt-2 text-sm text-pretty text-muted-foreground">
                    {e.blurb}
                  </p>
                </Tag>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
