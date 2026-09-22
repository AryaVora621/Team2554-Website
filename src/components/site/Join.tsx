import * as React from "react"
import { ArrowUpRight, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { SectionHeader } from "@/components/site/SectionHeader"
import { elsewhere, sectionColor, team } from "@/data/site"

type Status = "idle" | "submitting" | "success"

/**
 * Contact.
 *
 * The submit handler used to fake a 700ms request and then show
 * "your message has been noted" — the message went nowhere. On the
 * team's real site that quietly loses recruits and sponsors, so the
 * form now composes a mailto: to the team address and the copy says
 * exactly what happened. Swap in a real endpoint (Formspree, a
 * Worker, whatever the deploy target offers) and only `handleSubmit`
 * has to change.
 */
export function Join() {
  const [status, setStatus] = React.useState<Status>("idle")
  const [emailError, setEmailError] = React.useState<string | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "")
    const email = String(data.get("email") ?? "")
    const message = String(data.get("message") ?? "")

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setEmailError("Enter a valid email address.")
      return
    }
    setEmailError(null)
    setStatus("submitting")

    const body = `${message}\n\n— ${name} (${email})`
    window.location.href = `mailto:${team.email}?subject=${encodeURIComponent(
      `Website enquiry from ${name || "a visitor"}`
    )}&body=${encodeURIComponent(body)}`

    setStatus("success")
  }

  const facts = [
    { label: "Email", value: team.email, href: `mailto:${team.email}` },
    { label: "Location", value: `${team.school}, ${team.location}` },
    { label: "Program", value: `${team.program} · ${team.district}` },
  ]

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-b"
      style={{ ["--accent"]: sectionColor.contact } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="06"
          eyebrow="Get involved"
          title="Say hello to the Warhawks."
          description="Students, mentors, and future sponsors are always welcome. No experience needed — most of the team joined knowing nothing about robots."
        />

        <div className="mt-16 grid gap-16 border-t pt-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <dl>
              {facts.map((f, i) => (
                <div
                  key={f.label}
                  className={`grid grid-cols-[6rem_1fr] gap-4 py-5 ${i === 0 ? "" : "border-t"}`}
                >
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="text-sm text-pretty">
                    {f.href ? (
                      <a href={f.href} className="hover:text-foreground">
                        {f.value}
                      </a>
                    ) : (
                      f.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-2">
              {elsewhere.map((item) => (
                <Button
                  key={item.href}
                  variant="outline"
                  size="sm"
                  nativeButton={false}
                  className="group"
                  render={
                    <a href={item.href} target="_blank" rel="noreferrer" />
                  }
                >
                  {item.label}
                  <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
              ))}
            </div>
          </div>

          {status === "success" ? (
            <div className="flex items-start border-t pt-8 lg:border-t-0 lg:pt-0">
              <div>
                <p className="text-pretty">
                  Your email app should have opened with the message ready to
                  send.
                </p>
                <p className="mt-3 text-sm text-pretty text-muted-foreground">
                  If nothing happened, write to{" "}
                  <a
                    href={`mailto:${team.email}`}
                    className="text-foreground underline"
                  >
                    {team.email}
                  </a>{" "}
                  directly — we read everything.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-5">
              <div className="grid gap-2">
                <Label htmlFor="name" className="eyebrow">
                  Name
                </Label>
                <Input id="name" name="name" placeholder="Jane Doe" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="eyebrow">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  aria-invalid={emailError ? true : undefined}
                  aria-describedby={emailError ? "email-error" : undefined}
                  required
                />
                {emailError ? (
                  <p id="email-error" className="text-sm text-destructive">
                    {emailError}
                  </p>
                ) : null}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message" className="eyebrow">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="I'd like to join / sponsor / learn more..."
                  rows={4}
                  required
                />
              </div>
              <Button
                type="submit"
                className="btn-green"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Opening your email app
                  </>
                ) : (
                  "Send message"
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
