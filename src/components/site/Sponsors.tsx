import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { sectionColor, sponsors, team } from "@/data/site"

function monogram(name: string) {
  return name
    .replace(/^\d+\s*/, "")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export function Sponsors() {
  return (
    <section id="sponsors" className="scroll-mt-16 border-b"
      style={{ ["--accent"]: sectionColor.sponsors } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="04"
          eyebrow="Our sponsors"
          title="Powered by our supporters."
          description="Every bolt, battery, and competition entry is paid for by the companies and neighbours below. We are a public-school club — none of this is funded by the school."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sponsors.map((s, i) => {
            return (
              <Reveal key={s.name} delay={i * 60}>
                <div
                  className="row-hover flex h-full flex-col rounded-2xl border p-6"
                >
                  <div className="flex items-center gap-4">
                    <ImageSlot
                      src={s.logo}
                      alt={s.name}
                      aspect="aspect-square"
                      rounded="rounded-lg"
                      className="size-14 shrink-0"
                      label={monogram(s.name)}
                    />
                    <h3 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
                      <span className="accent-dot shrink-0" />
                      {s.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground text-pretty">{s.blurb}</p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8">
          <div className="flex flex-col items-start justify-between gap-5 border-t pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
                <span className="accent-dot shrink-0" />
                Want to see your logo here?
              </p>
              <p className="mt-1 text-sm text-muted-foreground text-pretty">
                Email us for the Team 2554 sponsorship packet and help power the next
                generation of engineers.
              </p>
            </div>
            <Button
              size="lg"
              nativeButton={false}
              className="group shrink-0"
              render={
                <a
                  href={`mailto:${team.email}?subject=${encodeURIComponent(
                    "Sponsorship enquiry — FRC Team 2554"
                  )}`}
                />
              }
            >
              Become a sponsor
              <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
