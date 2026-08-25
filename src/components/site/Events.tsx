import * as React from "react"
import { ArrowUpRight, CalendarDays } from "lucide-react"

import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { SectionHeader } from "@/components/site/SectionHeader"
import { events, sectionColor } from "@/data/site"

const tagFor: Record<string, string> = {
  "JPS STEM Day": "STEM Day",
  "Hack.JPS '25": "Hackathon",
  "Video Game Night": "Social",
}

function EventCard({
  e,
  accent,
  featured,
}: {
  e: (typeof events)[number]
  accent: string
  featured?: boolean
}) {
  const Tag = (e.href ? "a" : "div") as React.ElementType
  return (
    <Tag
      {...(e.href ? { href: e.href, target: "_blank", rel: "noreferrer" } : {})}
      className={`lift group flex h-full flex-col overflow-hidden rounded-2xl border ${
        featured ? "sm:flex-row" : ""
      }`}
      style={{ ["--accent"]: accent } as React.CSSProperties}
    >
      <ImageSlot
        accent={accent}
        src={e.image}
        aspect={featured ? "aspect-video sm:aspect-auto sm:w-[46%]" : "aspect-video"}
        rounded="rounded-none"
        icon={<CalendarDays className="size-7" />}
      />
      <div className="flex flex-1 flex-col p-6">
        <span className="chip mono w-fit rounded-full px-2.5 py-1 text-[0.7rem] tracking-wide uppercase">
          {tagFor[e.name] ?? "Event"}
        </span>
        <h3 className="mt-4 flex items-center gap-2 text-xl font-semibold tracking-tight">
          {e.name}
          {e.href ? (
            <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:accent-text" />
          ) : null}
        </h3>
        <p className="mt-2 max-w-md text-muted-foreground text-pretty">{e.blurb}</p>
      </div>
    </Tag>
  )
}

export function Events() {
  const featured = events.find((e) => e.href) ?? events[0]
  const rest = events.filter((e) => e !== featured)

  return (
    <section id="events" className="border-b">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="03"
          eyebrow="Outreach"
          accent={sectionColor.events}
          title="We don't just compete."
          description="Join one of our super fun outreach events and get hands-on with STEM."
        />

        <div className="mt-16 space-y-4">
          <Reveal>
            <EventCard e={featured} accent={sectionColor.events} featured />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {rest.map((e, i) => (
              <Reveal key={e.name} delay={i * 80}>
                <EventCard e={e} accent={sectionColor.events} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
