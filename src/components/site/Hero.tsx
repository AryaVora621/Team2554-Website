import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { LogoMarquee, Panel, Stat } from "@/components/schematic"
import { awards, awardsByRecentSeason, seasonsCompeted, sponsors, team } from "@/data/site"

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
 *
 * EVERY figure on these cards is sourced (The Blue Alliance for the
 * record and awards, the linked press for the outreach number). The
 * cards previously charted invented robot telemetry; see the note on
 * `robot` in src/data/site.ts.
 */

/** One tick per season competed. Reads as a run of unbroken years. */
function SeasonTicks({ count }: { count: number }) {
  return (
    <div className="flex h-[66px] items-end gap-[3px]" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          className={`h-full w-[4px] rounded-t-sm ${
            i === count - 1 ? "bg-up" : "bg-muted-foreground/35"
          }`}
        />
      ))}
    </div>
  )
}

/** Awards won per season. A zero season keeps a visible floor so the
 *  gap reads as "none that year", not as a rendering fault. */
function AwardBars({ data }: { data: { year: number; count: number }[] }) {
  const max = Math.max(...data.map((d) => d.count), 1)
  return (
    <div className="flex h-[66px] items-end gap-[9px] px-1" aria-hidden>
      {data.map((d, i) => (
        <i
          key={d.year}
          style={{ height: `${Math.max((d.count / max) * 100, 4)}%` }}
          className={`w-[9px] rounded-t-sm ${
            i === data.length - 1 ? "bg-up" : "bg-muted-foreground/45"
          }`}
        />
      ))}
    </div>
  )
}

const cards = [
  {
    key: "founded",
    pos: "lg:absolute lg:top-[17%] lg:left-0 lg:w-[218px]",
    tilt: -10,
    scale: 1,
    node: <Stat label="Founded" value={team.rookieYear} delta={team.location} />,
  },
  {
    key: "district",
    pos: "lg:absolute lg:top-[17%] lg:right-0 lg:w-[218px]",
    tilt: 8,
    scale: 0.94,
    node: <Stat label="District" value="FMA" delta="Mid-Atlantic" />,
  },
  {
    key: "seasons",
    pos: "lg:absolute lg:bottom-[12%] lg:left-[7%] lg:w-[238px]",
    tilt: 5,
    scale: 1.04,
    node: (
      <Stat
        label="Seasons competed"
        value={seasonsCompeted}
        delta="unbroken"
        direction="up"
        chart={<SeasonTicks count={seasonsCompeted} />}
      />
    ),
  },
  {
    key: "awards",
    pos: "lg:absolute lg:right-[7%] lg:bottom-[12%] lg:w-[238px]",
    tilt: -6,
    scale: 0.9,
    node: (
      <Stat
        label="Awards won"
        value={awards.length}
        delta="last 6 seasons"
        chart={<AwardBars data={awardsByRecentSeason} />}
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
              <div className="mono mt-0.5 text-[8.5px] tracking-[0.14em] text-[var(--amber)]">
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
          <p className="text-muted-foreground mx-auto mt-5 max-w-xl text-lg text-pretty">
            {team.school}'s robotics team. We build a competition robot in six weeks — and
            spend the rest of the year getting other people into engineering.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" nativeButton={false} render={<Link to="/#contact" />}>
              Join the team
              <ArrowRight className="opacity-50" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link to="/#sponsors" />}
            >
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
