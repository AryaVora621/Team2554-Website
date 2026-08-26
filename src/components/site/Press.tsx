import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { press, sectionColor, team } from "@/data/site"

export function Press() {
  return (
    <section id="press" className="border-b"
      style={{ ["--accent"]: sectionColor.press } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="06"
          eyebrow="In the press"
          title="What others are saying."
          action={
            <Button
              variant="outline"
              nativeButton={false}
              className="group"
              render={<a href={`${team.siteUrl}/press`} target="_blank" rel="noreferrer" />}
            >
              More coverage
              <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Button>
          }
        />

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {press.map((p, i) => {
            return (
              <Reveal key={p.title} delay={i * 80}>
                <a
                  href={`${team.siteUrl}/press`}
                  target="_blank"
                  rel="noreferrer"
                  className="row-hover group border-border/60 hover:border-border flex h-full flex-col overflow-hidden rounded-2xl border"
                >
                  <ImageSlot
                    src={p.image}
                    alt={p.image ? `${p.outlet}: ${p.title}` : ""}
                    aspect="aspect-video"
                    rounded="rounded-none"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-lg font-medium leading-snug text-balance">
                      “{p.title}”
                    </p>
                    <p className="eyebrow accent-text mt-auto flex items-center gap-2 pt-5">
                      <span className="accent-rule h-px w-4" />
                      {p.outlet}
                    </p>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
