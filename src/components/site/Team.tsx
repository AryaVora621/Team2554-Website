import * as React from "react"

import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { board, categoryColor, sectionColor } from "@/data/site"

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export function Team() {
  return (
    <section id="team" className="border-b">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="04"
          eyebrow="The executive board"
          accent={sectionColor.team}
          title="The people behind the machine."
          description="Captains and managers across every subteam keep the Warhawks running, season after season. This is the 2024–2025 board."
        />

        <div className="mt-16 space-y-14">
          {board.map((group) => {
            const accent = categoryColor[group.group] ?? "var(--primary)"
            return (
              <div
                key={group.group}
                style={{ ["--accent"]: accent } as React.CSSProperties}
              >
                <Reveal className="flex items-center gap-3 border-b pb-3">
                  <span className="dot" />
                  <h3 className="eyebrow accent-text">{group.group}</h3>
                  <span className="mono text-xs text-muted-foreground/50">
                    {String(group.members.length).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </Reveal>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {group.members.map((m, i) => (
                    <Reveal key={`${m.name}-${m.role}`} delay={i * 50}>
                      <div className="lift group h-full rounded-xl border p-3">
                        <ImageSlot
                          src={m.image}
                          alt={m.name}
                          accent={accent}
                          aspect="aspect-[3/4]"
                          label={initials(m.name)}
                        />
                        <div className="mt-3 px-1 pb-1">
                          <p className="font-medium tracking-tight">{m.name}</p>
                          <p className="mt-0.5 text-sm text-muted-foreground">{m.role}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
