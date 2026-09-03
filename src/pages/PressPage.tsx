import * as React from "react"
import { ArrowUpRight } from "lucide-react"

import { ImageSlot } from "@/components/site/ImageSlot"
import { PageHeader } from "@/components/site/PageHeader"
import { Reveal } from "@/components/site/Reveal"
import { press, sectionColor } from "@/data/site"

/**
 * /press — every article, each one linked to the real thing.
 *
 * An item without an `href` renders as a plain card rather than a
 * dead link. There is exactly one of those right now (the DoD STEM
 * feature); see the note in src/data/site.ts.
 */
export function PressPage() {
  const linked = press.filter((p) => p.href)
  const unlinked = press.filter((p) => !p.href)

  return (
    <>
      <PageHeader
        eyebrow="In the press"
        title={
          <>
            <span className="dim">What others</span> are saying.
          </>
        }
        description="National television, the New Jersey State Senate, and our own sponsors — coverage of the Warhawks, linked to the source."
        accent={sectionColor.press}
      />

      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.press } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
          <div className="grid gap-5 md:grid-cols-2">
            {linked.map((p, i) => (
              <Reveal key={p.href} delay={i * 70}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="row-hover group border-border/60 hover:border-border flex h-full flex-col overflow-hidden rounded-2xl border"
                >
                  {p.image ? (
                    <ImageSlot
                      src={p.image}
                      alt={`${p.outlet}: ${p.title}`}
                      aspect="aspect-video"
                      rounded="rounded-none"
                    />
                  ) : null}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="eyebrow accent-text flex items-center gap-2">
                      <span className="accent-rule h-px w-4" />
                      {p.outlet}
                      {p.date ? (
                        <span className="text-muted-foreground normal-case">· {p.date}</span>
                      ) : null}
                    </p>
                    <h2 className="mt-4 text-lg leading-snug font-medium text-balance">
                      “{p.title}”
                    </h2>
                    <p className="text-muted-foreground mt-3 text-sm text-pretty">
                      {p.summary}
                    </p>
                    <span className="text-foreground mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium">
                      Read at {p.outlet}
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {unlinked.length > 0 ? (
            <Reveal className="mt-16 border-t pt-10">
              <p className="eyebrow flex items-center gap-2.5">
                <span className="accent-rule h-px w-6" />
                Also covered by
              </p>
              <ul className="mt-6 grid gap-5 md:grid-cols-2">
                {unlinked.map((p) => (
                  <li
                    key={p.title}
                    className="border-border/60 flex h-full flex-col rounded-2xl border p-6"
                  >
                    <p className="eyebrow accent-text">{p.outlet}</p>
                    <p className="mt-3 leading-snug font-medium text-balance">“{p.title}”</p>
                    <p className="text-muted-foreground mt-3 text-sm text-pretty">
                      {p.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  )
}
