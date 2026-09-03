import * as React from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/site/PageHeader"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { awards, journey, sectionColor, seasonsCompeted, subteams, team } from "@/data/site"

/**
 * /journey — how a Warhawks season actually goes, who does which part
 * of it, and what the team has to show for nineteen of them.
 *
 * Everything on this page was previously competing for space on the
 * front page (the subteam list) or absent entirely (the season arc and
 * the award history).
 */
export function JourneyPage() {
  // Grouped newest-first so the timeline reads top-down by year.
  const byYear = awards.reduce<Map<number, typeof awards>>((acc, a) => {
    const bucket = acc.get(a.year) ?? []
    bucket.push(a)
    acc.set(a.year, bucket)
    return acc
  }, new Map())
  const years = [...byYear.keys()].sort((a, b) => b - a)

  return (
    <>
      <PageHeader
        eyebrow="Our journey"
        title={
          <>
            <span className="dim">Nineteen</span> seasons.
            <br />
            Same six weeks.
          </>
        }
        description={journey.summary}
        accent={sectionColor.journey}
      />

      {/* ── The season arc ─────────────────────────────────────── */}
      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.journey } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-28">
          <SectionHeader
            index="01"
            eyebrow="A season, week by week"
            title="From a rulebook to a robot."
          />

          <div className="mt-16 border-t">
            {journey.phases.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <div className="row-hover grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b px-2 py-8 sm:grid-cols-[4rem_14rem_1fr] sm:px-4">
                  <span className="mono accent-text text-2xl font-semibold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                      <span className="accent-dot" />
                      {p.title}
                    </h3>
                    <p className="eyebrow mt-2 sm:ml-[calc(0.4rem+0.75rem)]">{p.window}</p>
                  </div>
                  <p className="text-muted-foreground col-span-2 max-w-xl text-pretty sm:col-span-1">
                    {p.blurb}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Subteams ───────────────────────────────────────────── */}
      <section
        id="subteams"
        className="border-b scroll-mt-20"
        style={{ ["--accent"]: sectionColor.team } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-28">
          <SectionHeader
            index="02"
            eyebrow="Subteams"
            title="Four crafts, one machine."
            description={`Everyone joins a subteam and gets taught by the students a year ahead of them. At ${team.school}, that hand-off is what keeps the team going across nineteen years of graduations.`}
          />

          <div className="mt-16 border-t">
            {subteams.map((st, i) => (
              <Reveal key={st.name} delay={i * 70}>
                <div className="row-hover grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b px-2 py-8 sm:grid-cols-[4rem_14rem_1fr] sm:px-4">
                  <span className="mono accent-text text-2xl font-semibold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                    <span className="accent-dot" />
                    {st.name}
                  </h3>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-muted-foreground max-w-md text-pretty">{st.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {st.focus.map((f) => (
                        <span
                          key={f}
                          className="mono accent-chip rounded-full px-2.5 py-1 text-[0.7rem] tracking-wide uppercase"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Award history ──────────────────────────────────────── */}
      <section
        id="awards"
        className="border-b scroll-mt-20"
        style={{ ["--accent"]: sectionColor.press } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-28">
          <SectionHeader
            index="03"
            eyebrow="Award history"
            title="What we have to show for it."
            description={`Every award Team ${team.number} has taken since ${team.rookieYear}, as recorded by FIRST. Individual honours name the student who earned them.`}
          />

          <div className="mt-16 border-t">
            {years.map((year, yi) => (
              <Reveal key={year} delay={Math.min(yi, 6) * 50}>
                <div className="grid grid-cols-[3.5rem_1fr] gap-x-6 border-b py-7 sm:grid-cols-[6rem_1fr]">
                  <span className="text-display accent-text text-2xl tabular-nums sm:text-3xl">
                    {year}
                  </span>
                  <ul className="space-y-4">
                    {byYear.get(year)!.map((a) => (
                      <li key={`${a.name}-${a.event}`}>
                        <p className="font-medium tracking-tight text-pretty">
                          {a.name}
                          {a.person ? (
                            <span className="text-muted-foreground font-normal">
                              {" "}
                              — {a.person}
                            </span>
                          ) : null}
                        </p>
                        <p className="text-muted-foreground mt-0.5 text-sm">{a.event}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-5">
            <p className="text-muted-foreground text-sm text-pretty">
              {awards.length} awards across {seasonsCompeted} seasons of FIRST Mid-Atlantic
              competition.
            </p>
            <Button variant="outline" nativeButton={false} render={<Link to="/team" />}>
              Meet the people behind it
              <ArrowRight className="opacity-50" />
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  )
}
