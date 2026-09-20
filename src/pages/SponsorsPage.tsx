import * as React from "react"
import { ArrowUpRight, FileText } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ImageSlot } from "@/components/site/ImageSlot"
import { PageHeader } from "@/components/site/PageHeader"
import { Reveal } from "@/components/site/Reveal"
import { sectionColor, sponsors, sponsorship, team } from "@/data/site"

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

/**
 * /sponsors — the companies backing the team, and what it takes to
 * join them.
 *
 * Same shape as /team and /press: a page masthead, then one bordered
 * section carrying the full list. The front page keeps a short
 * sponsor strip; the tiers and their dollar figures live here only.
 *
 * Tier copy comes from `sponsorship` in data/site.ts, transcribed
 * from the team's own packet (public/sponsorship-packet.pdf).
 */
export function SponsorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our sponsors"
        title={
          <>
            <span className="dim">Powered by</span> our supporters.
          </>
        }
        description={`${sponsors.length} companies and neighbours pay for the parts, the batteries, and the competition entries. We are a public-school club — none of this is funded by the school.`}
        accent={sectionColor.sponsors}
      />

      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.sponsors } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
          <Reveal className="flex items-center gap-3 border-b pb-3">
            <span className="accent-dot" />
            <h2 className="eyebrow accent-text">Currently backing the team</h2>
            <span className="mono text-muted-foreground/50 text-xs">
              {String(sponsors.length).padStart(2, "0")}
            </span>
            <span className="bg-border h-px flex-1" />
          </Reveal>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sponsors.map((s, i) => (
              <Reveal key={s.name} delay={i * 60}>
                <div className="row-hover border-border/60 hover:border-border flex h-full flex-col rounded-2xl border p-6">
                  <div className="flex items-center gap-4">
                    <ImageSlot
                      src={s.logo}
                      alt={s.name}
                      aspect="aspect-square"
                      rounded="rounded-lg"
                      fit="contain"
                      className={cn("size-14 shrink-0", s.logoInvert && "bg-white")}
                      label={monogram(s.name)}
                    />
                    <h3 className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
                      <span className="accent-dot shrink-0" />
                      {s.name}
                    </h3>
                  </div>
                  <p className="text-muted-foreground mt-4 text-sm text-pretty">
                    {s.blurb}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* The membership packet, on the page. A sponsor deciding
              between $300 and $500 should not have to open a PDF to
              see what changes. Each card leads with its dollar range
              because the figure is the thing being compared, and
              lists only what that tier ADDS to the one before it. */}
          <Reveal className="mt-16 flex flex-wrap items-center gap-3 border-b pb-3">
            <span className="accent-dot" />
            <h2 className="eyebrow accent-text">
              Sponsorship tiers · {sponsorship.packetSeason}
            </h2>
            <span className="mono text-muted-foreground/50 text-xs">
              {String(sponsorship.tiers.length).padStart(2, "0")}
            </span>
            <span className="bg-border h-px flex-1" />
          </Reveal>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sponsorship.tiers.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 60}>
                <div className="row-hover border-border/60 hover:border-border flex h-full flex-col rounded-2xl border p-6">
                  <p className="text-display accent-text text-3xl tabular-nums">
                    {tier.range}
                  </p>
                  <p className="eyebrow mt-3">{tier.name}</p>
                  <ul className="mt-5 space-y-2.5 border-t pt-5">
                    {i > 0 ? (
                      <li className="text-muted-foreground text-sm">
                        Everything in {sponsorship.tiers[i - 1].name}, plus:
                      </li>
                    ) : null}
                    {tier.adds.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex gap-2.5 text-sm text-pretty"
                      >
                        <span className="accent-dot mt-2 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <p className="text-muted-foreground max-w-2xl text-sm text-pretty">
              {sponsorship.inKindNote}
            </p>
          </Reveal>

          <Reveal className="mt-12 flex flex-col items-start justify-between gap-5 border-t pt-10 sm:flex-row sm:items-center">
            <div>
              <p className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
                <span className="accent-dot shrink-0" />
                Want to see your logo here?
              </p>
              <p className="text-muted-foreground mt-1 text-sm text-pretty">
                Read the packet, then email{" "}
                <a
                  href={`mailto:${sponsorship.contactEmail}`}
                  className="hover:text-foreground"
                >
                  {sponsorship.contactEmail}
                </a>{" "}
                to confirm your level — or reply to us if we have already been
                in touch.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button
                size="lg"
                nativeButton={false}
                className="group"
                render={
                  <a
                    href={`mailto:${sponsorship.contactEmail}?cc=${team.email}&subject=${encodeURIComponent(
                      "Sponsorship enquiry — FRC Team 2554"
                    )}`}
                  />
                }
              >
                Become a sponsor
                <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                className="group"
                render={
                  <a
                    href={sponsorship.packetUrl}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                Sponsorship packet (PDF)
                <FileText className="transition-transform group-hover:translate-y-px" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
