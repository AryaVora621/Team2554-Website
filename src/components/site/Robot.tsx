import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { robot, sectionColor, team } from "@/data/site"

/**
 * The machine itself. Second on the front page, after impact.
 *
 * Both the photo and the spec table are DATA-GATED: with no photo,
 * ImageSlot falls back to its framed placeholder, and with no specs
 * the table is not rendered at all. The section is written so that it
 * reads as complete either way — nothing here claims a number the
 * team has not supplied. See the `robot` note in src/data/site.ts.
 */
export function Robot() {
  const hasSpecs = robot.specs.length > 0

  return (
    <section
      id="robot"
      className="border-b"
      style={{ ["--accent"]: sectionColor.build } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="02"
          eyebrow="The robot"
          title="Six weeks, start to finish."
          description={
            <>
              FIRST reveals a new game every January. From that morning we have six weeks to
              take a robot from an empty shop floor to competition-legal — designed, machined,
              wired, and programmed by students.
            </>
          }
          action={
            <Link
              to="/journey"
              className="group text-foreground inline-flex items-center gap-2 text-sm font-medium"
            >
              How a season works
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          }
        />

        <Reveal className="mt-16">
          {/* A real photo gets the full 16/9 band it deserves. With no
              photo the same box is just a hole in the page, so the
              placeholder is flattened to a strip rather than left to
              dominate the section. */}
          <ImageSlot
            src={robot.photo ?? undefined}
            alt={robot.name ? `${robot.name}, Team ${team.number}'s competition robot` : ""}
            aspect={robot.photo ? "aspect-[16/9]" : "aspect-[24/5]"}
            rounded="rounded-2xl"
            label={team.number}
          />
        </Reveal>

        {/* The caption row appears only once there is something real to
            caption. With no robot name and no specs it used to render as
            a bare season label, which is exactly the stale-game-title
            problem that got the old Season section cut. */}
        {robot.name || hasSpecs ? (
          <Reveal className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t pt-8">
            {robot.name ? (
              <div>
                <p className="eyebrow flex items-center gap-2.5">
                  <span className="accent-dot" />
                  Most recent season
                </p>
                <p className="text-display mt-3 text-3xl sm:text-4xl">{robot.name}</p>
              </div>
            ) : null}

            {hasSpecs ? (
              <dl className="flex flex-wrap gap-x-12 gap-y-5">
                {robot.specs.map((s) => (
                  <div key={s.label}>
                    <dt className="eyebrow">{s.label}</dt>
                    <dd className="mono mt-1.5 text-lg font-semibold tabular-nums">{s.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
