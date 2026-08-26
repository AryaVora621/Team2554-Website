import * as React from "react"
import { ArrowUpRight, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { SectionHeader } from "@/components/site/SectionHeader"
import { sectionColor, team } from "@/data/site"

type Status = "idle" | "submitting" | "success"

export function Join() {
  const [status, setStatus] = React.useState<Status>("idle")
  const [emailError, setEmailError] = React.useState<string | null>(null)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.elements.namedItem("email") as HTMLInputElement).value
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setEmailError("Enter a valid email address.")
      return
    }
    setEmailError(null)
    setStatus("submitting")
    window.setTimeout(() => setStatus("success"), 700)
  }

  const facts = [
    { label: "Email", value: team.email, href: `mailto:${team.email}` },
    { label: "Location", value: `${team.school}, ${team.location}` },
  ]

  return (
    <section id="contact" className="border-b"
      style={{ ["--accent"]: sectionColor.contact } as React.CSSProperties}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          index="07"
          eyebrow="Get involved"
          title="Say hello to the Warhawks."
          description="Students, mentors, and future sponsors are always welcome. Reach out and we'll get back to you."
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
                  <dd className="text-sm">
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
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                className="group"
                render={<a href={team.siteUrl} target="_blank" rel="noreferrer" />}
              >
                Main site
                <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                nativeButton={false}
                className="group"
                render={<a href={team.hackathonUrl} target="_blank" rel="noreferrer" />}
              >
                Hack.JPS
                <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>

          {status === "success" ? (
            <div className="flex items-center border-t pt-8 lg:border-t-0 lg:pt-0">
              <p className="text-muted-foreground text-pretty">
                Thanks — your message has been noted. We'll be in touch at the email you
                provided.
              </p>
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
              <Button type="submit" className="btn-green" disabled={status === "submitting"}>
                {status === "submitting" ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Sending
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
