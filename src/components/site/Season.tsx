import * as React from "react"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { season, sectionColor } from "@/data/site"
import rebuiltArtwork from "../../../images/Rebuilt.png"

export function Season() {
  return (
    <section id="season" className="border-b"
      style={{ ["--accent"]: sectionColor.season } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="02"
          eyebrow="Current season"
          title={`The ${season.year} challenge`}
          description="Each January, FIRST reveals a brand-new game. Here's what we're building toward."
        />

        <Reveal className="mt-16 grid items-start gap-12 border-t pt-12 lg:grid-cols-[minmax(0,1.15fr)_14rem_minmax(0,0.85fr)] lg:gap-10 xl:gap-14">
          <div>
            <p className="eyebrow">
              Season 2025–26 · {season.presenter}
            </p>
            <h3 className="text-display mt-4 text-6xl text-primary sm:text-8xl">
              {season.name}
            </h3>
            <p className="mt-8 max-w-lg text-lg text-muted-foreground text-pretty">
              {season.summary}
            </p>
          </div>

          <img
            src={rebuiltArtwork}
            alt="FIRST REBUILT presented by Haas"
            className="mx-auto h-auto w-full max-w-56"
          />

          <dl className="lg:border-l lg:pl-12">
            {season.facts.map((f, i) => (
              <div
                key={f.label}
                className={`flex items-baseline justify-between gap-6 py-5 ${
                  i === 0 ? "" : "border-t"
                }`}
              >
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mono text-right text-base font-medium tabular-nums">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
