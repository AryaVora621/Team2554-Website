import * as React from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"
import { IconSwap } from "@/components/site/IconSwap"
import { Reveal } from "@/components/site/Reveal"
import { joining, sectionColor, team, tryouts } from "@/data/site"
import classroomLogo from "../../images/logos/google-classroom.svg"
import docsLogo from "../../images/logos/google-docs.png"
import slidesLogo from "../../images/logos/google-slides.png"
import { Seo } from "@/components/site/Seo"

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
        <IconSwap active={copied} on={<Check />} off={<Copy />} />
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
    <>
      <Seo page="join" />
      <section
        className="border-b"
        style={{ ["--accent"]: sectionColor.contact } as React.CSSProperties}
      >
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-24">
          {/* Same masthead voice as /sponsors, /team, and /press: the
              claim in white, the elaboration in gray on its own line. */}
          <Reveal>
            <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Join the Warhawks.
              <span className="text-muted-foreground block">
                Open to all JPS students. Applications are due{" "}
                {tryouts.deadlineLabel}.
              </span>
            </h1>
          </Reveal>

          {/* The steps, as a ledger — the same rows the awards and press
              pages use: numeral left, content right, one hairline each. */}
          <Reveal delay={80}>
            <ol className="mt-16 border-t sm:mt-24">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-x-10 gap-y-3 border-b py-10 sm:grid-cols-[6rem_minmax(0,1fr)] sm:py-12"
                >
                  <span className="mono accent-text text-sm font-semibold tabular-nums sm:pt-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="flex items-center gap-2.5 text-[17px] leading-snug font-semibold tracking-[-0.01em] text-pretty">
                      {step.title}
                      {step.mark}
                    </h2>
                    <p className="text-muted-foreground mt-3 text-pretty">{step.body}</p>
                    {step.extra}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="text-muted-foreground text-sm text-pretty">
                Stuck on any of it? Email us and a student on the team will
                answer.
              </p>
              <a
                href={`mailto:${team.email}`}
                className="text-foreground -my-3 inline-block py-3 text-sm underline underline-offset-4"
              >
                {team.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
