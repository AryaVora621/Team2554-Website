import * as React from "react"
import { TrafficCone, TriangleAlert } from "lucide-react"

import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { robot, sectionColor, team } from "@/data/site"

const gameReveal = new Date("2027-01-09T12:00:00-05:00")

function getGameCountdown() {
  const remaining = Math.max(0, gameReveal.getTime() - Date.now())
  const totalSeconds = Math.floor(remaining / 1_000)

  return [
    { label: "Days", value: Math.floor(totalSeconds / 86_400) },
    { label: "Hours", value: Math.floor((totalSeconds % 86_400) / 3_600) },
    { label: "Minutes", value: Math.floor((totalSeconds % 3_600) / 60) },
    { label: "Seconds", value: totalSeconds % 60 },
  ]
}

/** Ticks every second now that SECONDS is on the board. */
function useGameCountdown() {
  const [countdown, setCountdown] = React.useState(getGameCountdown)

  React.useEffect(() => {
    const id = window.setInterval(() => setCountdown(getGameCountdown()), 1_000)
    return () => window.clearInterval(id)
  }, [])

  return countdown
}

function RobotBuildZone() {
  const countdown = useGameCountdown()

  return (
    <div
      role="img"
      aria-label="Countdown to the 2027 FIRST Robotics Competition game reveal"
      className="relative overflow-hidden rounded-2xl border bg-card"
      style={{ ["--build-orange"]: "oklch(0.74 0.18 55)" } as React.CSSProperties}
    >
      {/* Hazard tape across the top edge, cutting-mat grid behind. Both are
          decoration, both sit under the content and ignore pointer events. */}
      <div
        aria-hidden="true"
        className="hazard-band hazard-band-animated absolute inset-x-0 top-0 h-1.5"
      />
      <div aria-hidden="true" className="build-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="hazard-band absolute inset-x-0 bottom-0 h-1 opacity-30"
      />

      <div className="relative grid gap-10 px-6 py-10 sm:grid-cols-[9rem_1fr] sm:items-center sm:px-10 sm:py-14 lg:gap-16 lg:px-16">
        <div className="relative mx-auto grid size-28 place-items-center rounded-full border bg-background sm:size-32">
          <TriangleAlert
            aria-hidden="true"
            strokeWidth={1.4}
            className="size-14 text-[var(--build-orange)] sm:size-16"
          />
          {/* The cone rides the rim of the disc, so the sign reads as
              "work zone" rather than a generic warning glyph. */}
          <span className="absolute -right-1 -bottom-1 grid size-10 place-items-center rounded-full border bg-card sm:size-11">
            <TrafficCone
              aria-hidden="true"
              strokeWidth={1.6}
              className="size-5 text-[var(--build-orange)] sm:size-[1.375rem]"
            />
          </span>
        </div>

        <div>
          <p className="eyebrow text-[var(--build-orange)]">Next game reveal</p>
          <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
            The 2027 season starts here.
          </h3>

          {/* Sized to its own digits rather than stretched across quarters of
              the card — the old equal-width grid left each number stranded
              against a rule with a column of dead space beside it. */}
          <dl className="mt-8 flex items-stretch gap-x-4 sm:gap-x-6">
            {countdown.map((unit, i) => (
              <React.Fragment key={unit.label}>
                {i > 0 ? (
                  <div aria-hidden="true" className="w-px self-stretch bg-border" />
                ) : null}
                <div className="flex flex-col-reverse">
                  <dt className="eyebrow mt-2.5 text-[0.625rem]">{unit.label}</dt>
                  <dd
                    className={`mono text-3xl leading-none font-medium tracking-[-0.03em] tabular-nums sm:text-5xl ${
                      unit.label === "Seconds" ? "text-[var(--build-orange)]" : ""
                    }`}
                  >
                    {String(unit.value).padStart(2, "0")}
                  </dd>
                </div>
              </React.Fragment>
            ))}
          </dl>
        </div>
      </div>

      <div className="relative flex items-center gap-2.5 border-t px-6 py-3.5 sm:px-10 lg:px-16">
        <span
          aria-hidden="true"
          className="build-pulse size-1.5 rounded-full bg-[var(--build-orange)]"
        />
        <p className="mono text-[10px] font-semibold tracking-[0.17em] text-[var(--build-orange)] uppercase">
          Build in progress
        </p>
      </div>
    </div>
  )
}

/**
 * The machine itself, after the team introduction and impact.
 *
 * Both the photo and the spec table are DATA-GATED: with no photo,
 * RobotBuildZone holds the space with a season-aware construction scene;
 * with no specs, the table is not rendered at all. Nothing here claims a
 * robot detail the team has not supplied. See `robot` in src/data/site.ts.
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
          index="03"
          eyebrow="The robot"
          title="Six weeks, start to finish."
          description={
            <>
              FIRST reveals a new game every January. From that morning we have
              six weeks to take a robot from an empty shop floor to
              competition-legal — designed, machined, wired, and programmed by
              students.
            </>
          }
        />

        {robot.photo ? (
          <Reveal className="mt-16">
            <ImageSlot
              src={robot.photo}
              alt={
                robot.name
                  ? `${robot.name}, Team ${team.number}'s competition robot`
                  : `Team ${team.number}'s competition robot`
              }
              aspect="aspect-[16/9]"
              rounded="rounded-2xl"
            />
          </Reveal>
        ) : (
          <div className="mt-16">
            <RobotBuildZone />
          </div>
        )}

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
                <p className="text-display mt-3 text-3xl sm:text-4xl">
                  {robot.name}
                </p>
              </div>
            ) : null}

            {hasSpecs ? (
              <dl className="flex flex-wrap gap-x-12 gap-y-5">
                {robot.specs.map((s) => (
                  <div key={s.label}>
                    <dt className="eyebrow">{s.label}</dt>
                    <dd className="mono mt-1.5 text-lg font-semibold tabular-nums">
                      {s.value}
                    </dd>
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
