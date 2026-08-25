import * as React from "react"

import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { categoryColor, sectionColor, subteams, team } from "@/data/site"

export function About() {
  return (
    <section id="about" className="border-b">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="01"
          eyebrow="About us"
          accent={sectionColor.about}
          title="Four subteams. One robot. Six weeks."
          description={
            <>
              Every January, students get six weeks to design and build a robot for the FRC
              challenge and compete nationwide. At {team.school} in {team.location}, each
              subteam masters its craft — then it all comes together.
            </>
          }
        />

        <div className="mt-16 border-t">
          {subteams.map((st, i) => {
            const accent = categoryColor[st.name] ?? "var(--primary)"
            return (
              <Reveal key={st.name} delay={i * 70}>
                <div
                  className="row-hover grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b px-2 py-8 sm:grid-cols-[4rem_14rem_1fr] sm:px-4"
                  style={{ ["--accent"]: accent } as React.CSSProperties}
                >
                  <span className="mono text-2xl font-semibold accent-text tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                    <span className="dot" />
                    {st.name}
                  </h3>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="max-w-md text-muted-foreground text-pretty">{st.blurb}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {st.focus.map((f) => (
                        <span
                          key={f}
                          className="chip mono rounded-full px-2.5 py-1 text-[0.7rem] tracking-wide uppercase"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
