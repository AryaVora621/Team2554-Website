import { nav, team } from "@/data/site"

export function Footer() {
  return (
    <footer className="overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-semibold tracking-tight">The Warhawks</p>
            <p className="eyebrow mt-2">FRC Team 2554 · {team.location}</p>
            <a
              href={`mailto:${team.email}`}
              className="mt-4 inline-block text-sm text-muted-foreground hover:text-foreground"
            >
              {team.email}
            </a>
          </div>

          <div>
            <p className="eyebrow">Sections</p>
            <nav className="mt-4 flex flex-col gap-2.5">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="eyebrow">Elsewhere</p>
            <nav className="mt-4 flex flex-col gap-2.5">
              <a
                href={team.siteUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Main site
              </a>
              <a
                href={team.hackathonUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Hack.JPS
              </a>
              <a
                href={`${team.siteUrl}/press`}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Press
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-16 flex items-end justify-between border-t pt-6">
          <p className="eyebrow">© {new Date().getFullYear()} Team 2554</p>
          <span
            aria-hidden
            className="numeral-ghost -mb-4 text-7xl leading-none sm:text-9xl"
          >
            {team.number}
          </span>
        </div>
      </div>
    </footer>
  )
}
