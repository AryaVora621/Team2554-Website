import * as React from "react"

import { ImageSlot } from "@/components/site/ImageSlot"
import { Reveal } from "@/components/site/Reveal"
import { sectionColor, team } from "@/data/site"

/**
 * A concise introduction immediately below the hero. The copy and team
 * photograph share one editorial frame so visitors meet the people before
 * seeing the team's impact, robot, and events.
 */
export function About() {
  return (
    <section
      id="about"
      className="border-b"
      style={{ ["--accent"]: sectionColor.about } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <Reveal className="grid overflow-hidden rounded-2xl border lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)]">
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="accent-text font-semibold">01</span>
              <span className="accent-rule h-px w-6" />
              Who we are
            </p>

            <h2 className="section-title mt-7 text-3xl sm:text-4xl">
              Team {team.number}.{" "}
              <span className="text-muted-foreground">The Warhawks.</span>
            </h2>

            <div className="mt-7 space-y-5 leading-7 text-pretty text-muted-foreground">
              <p>
                We are {team.school}&apos;s {team.program} team, based in{" "}
                {team.location}. Since {team.rookieYear}, students have
                designed, built, wired, and programmed competition robots from
                the ground up.
              </p>
              <p>
                Every January, FIRST releases a new challenge. We turn it into a
                working machine—testing ideas, machining parts, writing
                autonomous code, and learning to perform under the pressure of
                competition.
              </p>
              <p>
                Mechanical, Electrical, Programming, and Operations each bring a
                different discipline. Together, we build robots, run outreach
                programs, and create a path into engineering for the students
                around us.
              </p>
            </div>
          </div>

          <ImageSlot
            src={team.photo ?? undefined}
            alt={
              team.photo
                ? `Students from FIRST Robotics Team ${team.number}, the Warhawks`
                : ""
            }
            aspect="aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]"
            rounded="rounded-none"
            label={team.number}
            className="border-x-0 border-b-0 lg:border-y-0 lg:border-r-0 lg:border-l"
          />
        </Reveal>
      </div>
    </section>
  )
}
