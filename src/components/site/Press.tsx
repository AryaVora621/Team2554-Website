import * as React from "react"
import { ArrowUpRight, Newspaper } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { press, sectionColor, team } from "@/data/site"

export function Press() {
  return (
    <section id="press" className="border-b">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="06"
          eyebrow="In the press"
          accent={sectionColor.press}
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
            const accent = sectionColor.press
            return (
              <Reveal key={p.title} delay={i * 80}>
                <a
                  href={`${team.siteUrl}/press`}
                  target="_blank"
                  rel="noreferrer"
                  className="lift group flex h-full flex-col overflow-hidden rounded-2xl border"
                  style={{ ["--accent"]: accent } as React.CSSProperties}
                >
                  <ImageSlot
                    src={p.image}
                    accent={accent}
                    aspect="aspect-video"
                    rounded="rounded-none"
                    icon={<Newspaper className="size-7" />}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-lg font-medium leading-snug text-balance">
                      “{p.title}”
                    </p>
                    <p className="eyebrow accent-text mt-auto pt-5">{p.outlet}</p>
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
