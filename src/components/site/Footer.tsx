import { Link } from "react-router-dom"

import { elsewhere, nav, team } from "@/data/site"

/**
 * There is deliberately NO "main site" link here. This site IS the
 * team's main site — linking jpsrobotics2554.org from its own footer
 * sent visitors in a circle. `elsewhere` holds only genuinely
 * off-site destinations.
 */
export function Footer() {
  return (
    <footer className="overflow-hidden border-t">
      <div className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-semibold tracking-tight">The Warhawks</p>
            <p className="eyebrow mt-2">FRC Team {team.number} · {team.location}</p>
            <p className="text-muted-foreground mt-3 max-w-xs text-sm text-pretty">
              {team.school}'s FIRST Robotics Competition team, {team.district} district.
            </p>
            <a
              href={`mailto:${team.email}`}
              className="text-muted-foreground hover:text-foreground mt-4 inline-block text-sm"
            >
              {team.email}
            </a>
          </div>

          <div>
            <p className="eyebrow">Pages</p>
            <nav className="mt-4 flex flex-col items-start gap-2.5">
              <Link to="/" className="text-muted-foreground hover:text-foreground text-sm">
                Home
              </Link>
              {nav.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-muted-foreground hover:text-foreground text-sm"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/#contact"
                className="text-muted-foreground hover:text-foreground text-sm"
              >
                Contact
              </Link>
            </nav>
          </div>

          <div>
            <p className="eyebrow">Elsewhere</p>
            <nav className="mt-4 flex flex-col items-start gap-2.5">
              {elsewhere.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground text-sm"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-16 flex items-end justify-between border-t pt-6">
          <p className="eyebrow">© {new Date().getFullYear()} Team {team.number}</p>
          <span aria-hidden className="numeral-ghost -mb-4 text-7xl leading-none sm:text-9xl">
            {team.number}
          </span>
        </div>
      </div>
    </footer>
  )
}
