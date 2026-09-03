import * as React from "react"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { ImageSlot } from "@/components/site/ImageSlot"
import { PageHeader } from "@/components/site/PageHeader"
import { Reveal } from "@/components/site/Reveal"
import { board, sectionColor } from "@/data/site"

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

/** /team — the executive board. Moved off the front page: a visitor
 *  who has not decided they care about the team yet does not need
 *  twenty-one headshots. */
export function TeamPage() {
  const total = board.reduce((n, g) => n + g.members.length, 0)

  return (
    <>
      <PageHeader
        eyebrow="The executive board"
        title={
          <>
            <span className="dim">The people</span> behind the machine.
          </>
        }
        description="Captains and managers across every subteam keep the Warhawks running, season after season. This is the 2024–2025 board."
        accent={sectionColor.team}
      >
        <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-6 border-t pt-8">
          <div>
            <dt className="eyebrow">Board members</dt>
            <dd className="mono mt-1.5 text-2xl font-bold tabular-nums">{total}</dd>
          </div>
          <div>
            <dt className="eyebrow">Areas</dt>
            <dd className="mono mt-1.5 text-2xl font-bold tabular-nums">{board.length}</dd>
          </div>
        </dl>
      </PageHeader>

      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.team } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl space-y-14 px-6 py-20 sm:py-24">
          {board.map((group) => (
            <div key={group.group}>
              <Reveal className="flex items-center gap-3 border-b pb-3">
                <span className="accent-dot" />
                <h2 className="eyebrow accent-text">{group.group}</h2>
                <span className="mono text-muted-foreground/50 text-xs">
                  {String(group.members.length).padStart(2, "0")}
                </span>
                <span className="bg-border h-px flex-1" />
              </Reveal>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {group.members.map((m, i) => (
                  <Reveal key={`${m.name}-${m.role}`} delay={i * 50}>
                    <div className="row-hover border-border/60 hover:border-border h-full rounded-xl border p-3">
                      <ImageSlot
                        src={m.image}
                        alt={m.name}
                        aspect="aspect-[3/4]"
                        label={initials(m.name)}
                      />
                      <div className="mt-3 px-1 pb-1">
                        <p className="font-medium tracking-tight">{m.name}</p>
                        <p className="text-muted-foreground mt-0.5 text-sm">{m.role}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}

          <Reveal className="flex flex-wrap items-center justify-between gap-5 border-t pt-10">
            <p className="text-muted-foreground text-pretty">
              The board is elected from the team each spring — every one of these roles is
              filled by a student.
            </p>
            <Button variant="outline" nativeButton={false} render={<Link to="/#contact" />}>
              Join the team
              <ArrowRight className="opacity-50" />
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  )
}
