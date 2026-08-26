import { ArrowRight, ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { LogoMarquee, Panel, Stat } from "@/components/schematic"
import { robot, sponsors, team } from "@/data/site"

/**
 * Hero — orbit arrangement with chart-led cards.
 *
 *            ┌────┐  2554 tile (only drop shadow on the site)
 *   ┌────┐   └────┘         ┌────┐      Four cards, and only two
 *   │plain│                 │plain│     carry a graphic. If every
 *   └────┘   THE            └────┘      card charts something, none
 *            WARHAWKS                   of them reads as important.
 *   ┌────┐   John P. Stevens  ┌────┐
 *   │chart│  [Join] [Sponsor] │chart│
 *
 * Below lg the orbit collapses to a plain grid beneath the copy —
 * absolute positioning has nowhere to go on a phone.
 */

function Bars({ values }: { values: readonly number[] }) {
  return (
    <div className="flex h-[66px] items-end gap-[9px] px-1">
      {values.map((v, i) => (
        <i
          key={i}
          style={{ height: `${v}%` }}
          className={`w-[9px] rounded-t-sm ${
            i === values.length - 1 ? "bg-up" : "bg-muted-foreground/45"
          }`}
        />
      ))}
    </div>
  )
}

function Spark({ points }: { points: readonly number[] }) {
  const d = points.map((y, i) => `${(i / (points.length - 1)) * 200},${y}`).join(" ")
  return (
    <svg viewBox="0 0 200 66" width="100%" height="66" aria-hidden>
      <polyline points={d} fill="none" stroke="var(--up)" strokeWidth="2.5" />
    </svg>
  )
}

const cards = [
  {
    key: "drivetrain",
    pos: "lg:absolute lg:top-[17%] lg:left-0 lg:w-[218px]",
    tilt: -10,
    scale: 1,
    node: (
      <Stat
        label="Drivetrain"
        value={robot.drivetrain.type}
        delta={robot.drivetrain.topSpeed}
      />
    ),
  },
  {
    key: "weight",
    pos: "lg:absolute lg:top-[17%] lg:right-0 lg:w-[218px]",
    tilt: 8,
    scale: 0.94,
    node: (
      <Stat
        label="Weight"
        value={robot.weight.lb}
        unit="lb"
        delta={`${robot.weight.limitLb - robot.weight.lb} lb under`}
        direction="up"
      />
    ),
  },
  {
    key: "cycle",
    pos: "lg:absolute lg:bottom-[12%] lg:left-[7%] lg:w-[238px]",
    tilt: 5,
    scale: 1.04,
    node: (
      <Stat
        label="Cycle time"
        value={robot.cycle.sec}
        unit="sec"
        delta={`${robot.cycle.deltaSec}s`}
        direction="up"
        chart={<Bars values={robot.cycle.history} />}
      />
    ),
  },
  {
    key: "code",
    pos: "lg:absolute lg:right-[7%] lg:bottom-[12%] lg:w-[238px]",
    tilt: -6,
    scale: 0.9,
    node: (
      <Stat
        label="Lines of code"
        value={robot.code.lines.toLocaleString()}
        delta={robot.code.language}
        chart={<Spark points={robot.code.trend} />}
      />
    ),
  },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b">
      <div className="relative min-h-[38rem] py-20 lg:flex lg:items-center lg:justify-center">
        {/*
          Card layer is a SIBLING of the text container, not a child.
          It deliberately uses the full hero canvas: putting a max-width on
          this layer makes the cards jump inward once the viewport crosses
          that cap and breaks the edge-cropped orbit composition.
        */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {cards.map((c) => (
            <Panel
              key={c.key}
              tilt={c.tilt}
              scale={c.scale}
              className={`bg-card/95 pointer-events-auto rounded-[20px] p-4 ${c.pos}`}
            >
              {c.node}
            </Panel>
          ))}
        </div>

        <div className="hero-rise relative z-20 mx-auto w-full max-w-6xl px-6 text-center lg:w-[720px]">
          {/*
            In NORMAL FLOW, not absolutely positioned.

            As an absolute element the flex centring could not see it, so
            items-center balanced the text block alone and the composition
            sat 51px high. Compensating with padding just trades one magic
            number for another. In flow, the tile is part of what gets
            centred and the balance is structural.
          */}
          <div
            aria-hidden
            className="bg-secondary z-10 mx-auto mb-9 hidden size-[88px] -rotate-[13deg] place-items-center rounded-[22px] border shadow-[0_26px_52px_-20px_#000] lg:grid"
          >
            <div className="text-center">
              <div className="mono text-[15px] font-semibold">{team.number}</div>
              <div className="mono text-[var(--amber)] mt-0.5 text-[8.5px] tracking-[0.14em]">
                FRC
              </div>
            </div>
          </div>

          <p className="eyebrow">
            FIRST Robotics · Team {team.number} ·{" "}
            <span className="text-up">{team.location}</span>
          </p>
          <h1 className="text-display mt-6 text-[clamp(2.4rem,10.5vw,6.2rem)]">
            <span className="dim">The</span> Warhawks
          </h1>
          <p className="text-muted-foreground mt-4 text-lg">{team.school}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" nativeButton={false} render={<a href="#contact" />}>
              Join the team
              <ArrowRight className="opacity-50" />
            </Button>
            <Button size="lg" variant="outline" nativeButton={false} render={<a href="#sponsors" />}>
              Sponsor us
              <ArrowUpRight className="opacity-50" />
            </Button>
          </div>

          {/* Below lg the orbit has nowhere to go, so the same cards
              render as a plain stacked grid beneath the copy. */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:hidden">
            {cards.map((c) => (
              <Panel key={c.key} className="bg-card/95 rounded-[20px] p-4 text-left">
                {c.node}
              </Panel>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t py-9">
        <LogoMarquee items={sponsors} duration={44} />
      </div>
    </section>
  )
}
