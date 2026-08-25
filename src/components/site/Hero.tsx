import * as React from "react"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { hueCycle, season, stats, team } from "@/data/site"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b">
      <div className="hero-grid" />
      <div
        className="hero-glow -top-40 left-[2%] size-[42rem]"
        style={{ background: "color-mix(in oklch, var(--c-green) 60%, transparent)", opacity: 0.28 }}
      />
      <div
        className="hero-glow top-[-6rem] right-[6%] size-[34rem]"
        style={{ background: "color-mix(in oklch, var(--c-blue) 60%, transparent)", opacity: 0.24 }}
      />
      <div
        className="hero-glow bottom-[-10rem] left-[38%] size-[28rem]"
        style={{ background: "color-mix(in oklch, var(--c-violet) 55%, transparent)", opacity: 0.2 }}
      />
      <span
        aria-hidden
        className="numeral-fill pointer-events-none absolute -top-16 right-[-4%] hidden text-[26rem] leading-none opacity-80 lg:block"
      >
        {team.number}
      </span>

      <div className="relative mx-auto w-full max-w-6xl px-6 py-32 sm:py-40">
        <div className="hero-rise max-w-3xl">
          <p className="eyebrow">
            FIRST Robotics Competition · Est. Edison, NJ
          </p>

          <h1 className="text-display mt-6 text-5xl text-balance sm:text-7xl">
            Building tomorrow's{" "}
            <span className="text-vivid">engineers</span> today.
          </h1>

          <p className="mt-7 max-w-xl text-lg text-muted-foreground text-pretty">
            {team.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button size="lg" nativeButton={false} className="group" render={<a href="#contact" />}>
              Join the team
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href="#season" />}
            >
              The {season.name} season
            </Button>
          </div>

          <dl className="mt-20 grid max-w-2xl grid-cols-2 border-t sm:grid-cols-4 sm:border-t-0 sm:divide-x sm:border-l">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`px-0 py-5 sm:px-6 sm:py-0 ${i >= 2 ? "border-t sm:border-t-0" : ""} ${
                  i % 2 === 1 ? "border-l pl-5 sm:border-l-0 sm:pl-6" : ""
                }`}
              >
                <dt className="mono text-3xl font-semibold tracking-tight sm:text-4xl">
                  {s.value}
                </dt>
                <dd
                  className="eyebrow mt-2 flex items-center gap-2"
                  style={{ ["--accent"]: hueCycle[i % hueCycle.length] } as React.CSSProperties}
                >
                  <span className="dot size-1.5" />
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
