import * as React from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/site/Reveal"
import { joining, team, tryouts } from "@/data/site"
import classroomLogo from "../../images/logos/google-classroom.svg"
import docsLogo from "../../images/logos/google-docs.png"
import slidesLogo from "../../images/logos/google-slides.png"

/** Reverts to the copy icon this long after a successful copy. */
const COPIED_MS = 2000

/**
 * The class code is the one thing on this page a visitor has to carry
 * into another app, so it gets a copy button as well as being legible
 * enough to type from a phone.
 */
function ClassroomCode() {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), COPIED_MS)
    return () => window.clearTimeout(id)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(joining.classroomCode)
      setCopied(true)
    } catch {
      // Clipboard is blocked on insecure origins and in some mobile
      // browsers. The code is on screen either way, so this is silent.
    }
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <code className="mono rounded-lg border bg-muted/40 px-4 py-3 text-lg tracking-[0.22em] select-all">
        {joining.classroomCode}
      </code>
      <Button variant="outline" onClick={copy} aria-label="Copy the class code">
        {copied ? <Check /> : <Copy />}
        {copied ? "Copied" : "Copy code"}
      </Button>
      <Button
        variant="outline"
        nativeButton={false}
        className="group"
        render={<a href={joining.classroomUrl} target="_blank" rel="noreferrer" />}
      >
        Open Google Classroom
        <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Button>
    </div>
  )
}

/** Step 2. Empty until someone fills in `joining.slideshowUrl`. */
function Slideshow() {
  if (!joining.slideshowUrl) {
    return (
      <div className="mt-6 flex aspect-video w-full items-center justify-center rounded-lg border border-dashed">
        <p className="px-6 text-center text-sm text-muted-foreground text-balance">
          The slideshow goes here — it will appear on this page as soon as it
          is posted.
        </p>
      </div>
    )
  }

  return (
    <div className="mt-6 aspect-video w-full overflow-hidden rounded-lg border">
      <iframe
        src={joining.slideshowUrl}
        title={joining.slideshowTitle}
        allowFullScreen
        className="h-full w-full"
      />
    </div>
  )
}

/**
 * The Google product logo that sits beside a step title. Decorative —
 * the title already names the product, so the alt text stays empty
 * rather than making a screen reader say "Google Slides" twice.
 */
function StepMark({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      width={22}
      height={22}
      className="size-[1.375rem] shrink-0"
    />
  )
}

type Step = {
  title: string
  /** Optional product logo shown inline after the title. */
  mark?: React.ReactNode
  body: React.ReactNode
  extra?: React.ReactNode
}

/** /join — everything a new student has to do, in order. */
export function JoinPage() {
  const steps: Step[] = [
    {
      title: "Join our Google Classroom",
      mark: <StepMark src={classroomLogo} />,
      body: (
        <>
          Sign in with your school Google account and join with this class
          code. Everything else — the slideshow, the assignments, every
          announcement — lives in there.
        </>
      ),
      extra: <ClassroomCode />,
    },
    {
      title: "Read through the slideshow",
      mark: <StepMark src={slidesLogo} />,
      body: (
        <>
          It walks through what the team actually does across a season, the
          subteams you can join, and what the time commitment looks like.
        </>
      ),
      extra: <Slideshow />,
    },
    {
      title: `Finish the assignments by ${tryouts.deadlineLabel}`,
      mark: <StepMark src={docsLogo} />,
      body: (
        <>
          Complete every assignment posted in the Google Classroom before{" "}
          <strong className="font-medium text-foreground">
            {tryouts.deadlineLabel}
          </strong>
          . That is the deadline — assignments turned in after it are not
          counted, so start early rather than on the last night.
        </>
      ),
    },
  ]

  return (
    <div style={{ ["--accent"]: "var(--c-join)" } as React.CSSProperties}>
      <header className="border-b">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 sm:py-20">
          <Reveal className="grid gap-10 md:grid-cols-[minmax(0,1fr)_18rem] md:items-end">
            <div>
              <p className="eyebrow flex items-center gap-2.5 text-muted-foreground">
                <span className="accent-rule h-px w-6" />
                Team {team.number} / Tryouts
              </p>
              <h1 className="mt-7 text-3xl font-medium tracking-[-0.035em] text-balance sm:text-4xl">
                Three steps to join the Warhawks.
              </h1>
            </div>

            <div className="border-l pl-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Open to all JPS students. No experience needed — most of the
                team joined knowing nothing about robots.
              </p>
              <p className="mono mt-4 text-xs tracking-[0.16em] text-muted-foreground/70 uppercase">
                Deadline · {tryouts.deadlineLabel}
              </p>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="border-b">
        <div className="mx-auto w-full max-w-6xl px-6 py-12 sm:py-16">
          <ol className="border-t">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={Math.min(index * 60, 180)}>
                <li className="grid gap-x-8 gap-y-3 border-b py-10 sm:grid-cols-[4rem_minmax(0,1fr)]">
                  <span className="mono accent-text text-sm font-semibold tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="max-w-2xl">
                    <h2 className="flex items-center gap-2.5 font-medium tracking-tight text-pretty">
                      {step.title}
                      {step.mark}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
                      {step.body}
                    </p>
                    {step.extra}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="text-sm text-muted-foreground text-pretty">
              Stuck on any of it? Email us and a student on the team will
              answer.
            </p>
            <a
              href={`mailto:${team.email}`}
              className="text-sm text-foreground underline underline-offset-4"
            >
              {team.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
