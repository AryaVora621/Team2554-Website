import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { awards, impact, press, sectionColor } from "@/data/site"

/**
 * The first thing below the fold. This is the section that has to
 * answer "why does this club matter" before a visitor decides whether
 * to keep scrolling — so it leads with reach and one real project,
 * not with a list of events.
 */
export function Impact() {
  const recentAwards = awards.slice(0, 4)
  const outlets = Array.from(new Set(press.map((p) => p.outlet)))

  return (
    <section
      id="impact"
      className="border-b"
      style={{ ["--accent"]: sectionColor.impact } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="01"
          eyebrow="Our impact"
          title={impact.headline}
          description={impact.summary}
        />

        {/* The numbers. Four columns of one figure each — no cards, so
            this does not compete with the hero's panel cluster. */}
        <div className="mt-16 grid grid-cols-2 gap-px border-t bg-border lg:grid-cols-4">
          {impact.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="bg-background">
              <div className="h-full px-1 py-8 sm:px-5">
                <p className="text-display accent-text text-4xl sm:text-5xl">{s.value}</p>
                <p className="mt-4 font-medium tracking-tight">{s.label}</p>
                <p className="text-muted-foreground mt-1 text-sm text-pretty">{s.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* One project, told properly. A grid of six outreach thumbnails
            would say less than this single thing does. */}
        <Reveal className="mt-20 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <ImageSlot
            src={impact.spotlight.image}
            alt={`${impact.spotlight.name} — an AI wearable built by Team 2554`}
            aspect="aspect-[4/3]"
            rounded="rounded-2xl"
          />
          <div>
            <p className="eyebrow flex items-center gap-2.5">
              <span className="accent-rule h-px w-6" />
              Project spotlight
            </p>
            <h3 className="section-title mt-4 text-3xl sm:text-4xl">{impact.spotlight.name}</h3>
            <p className="text-muted-foreground mt-4 text-lg text-pretty">
              {impact.spotlight.blurb}
            </p>
            <a
              href={impact.spotlight.href}
              target="_blank"
              rel="noreferrer"
              className="group text-foreground mt-6 inline-flex items-center gap-2 text-sm font-medium"
            >
              Watch the Cheddar News segment
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        {/* Recognition, kept to four lines. The full list lives on
            /journey, where there is room for it. */}
        <Reveal className="mt-20 border-t pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="accent-rule h-px w-6" />
              Recent recognition
            </p>
            <Link
              to="/journey#awards"
              className="text-muted-foreground hover:text-foreground group inline-flex items-center gap-1.5 text-sm"
            >
              All {awards.length} awards
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="mt-6">
            {recentAwards.map((a) => (
              <li
                key={`${a.year}-${a.name}-${a.event}`}
                className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-5 gap-y-1 border-t py-4 sm:grid-cols-[3.5rem_1fr_auto]"
              >
                <span className="mono accent-text text-sm font-semibold tabular-nums">
                  {a.year}
                </span>
                <span className="font-medium tracking-tight text-pretty">
                  {a.name}
                  {a.person ? (
                    <span className="text-muted-foreground font-normal"> — {a.person}</span>
                  ) : null}
                </span>
                <span className="text-muted-foreground col-start-2 text-sm sm:col-start-3 sm:text-right">
                  {a.event}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Press is its own page; this is the pointer to it. */}
        <Reveal className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-8">
          <span className="eyebrow">As covered by</span>
          {outlets.map((o) => (
            <span key={o} className="text-muted-foreground text-sm">
              {o}
            </span>
          ))}
          <Link
            to="/press"
            className="group text-foreground ml-auto inline-flex items-center gap-1.5 text-sm font-medium"
          >
            Read the coverage
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
