# TODOS

## Deploy pipeline
**What:** CI that builds on push to `master` and publishes to a host.

**Why:** There is no `.github/workflows`, no Vercel/Netlify/Cloudflare config, and
`dist/` is built locally. The Schematic Monochrome redesign publishes nothing
until this exists. The team's real site is `jpsrobotics2554.org`.

**Value:** A team member can edit `src/data/site.ts` next season and see it go
live without a local toolchain. That matters for a club whose members turn over
every year.

**Cost:** Needs a host decision and repo secrets. Infrastructure, not design.

**Depends on:** picking a host; the repo has no git remote configured yet.

**Next step:** run `/setup-deploy`.

---

## Team color accent pass
**What:** Introduce the Warhawks accent as `--team`, after the monochrome build
lands.

**Why:** Color was deliberately deferred so the layout has to hold up in pure
gray first — if it only works because things are colored, it doesn't work. That
method only pays off if the second half actually happens.

**Rule it must follow:** premise 3 of the design doc — color is earned, never
decorative. The accent appears only where it carries meaning (a status, a live
indicator, a delta), never as a brand skin. One accent, and never the sole
signal for any state.

**Value:** The team's own identity ends up on the team's own site, placed
deliberately rather than sprayed.

**Cost:** Small, once the colors are known.

**Depends on:** confirming the official Warhawks colors (open question 1 in the
design doc). The `--team` slot is already reserved in `DESIGN.md`.

**Blocked by:** the monochrome build reaching a reviewable state.

---

## Test infrastructure
**What:** Vitest + Testing Library covering the six schematic primitives, the
contact form's four states, and the empty-state section-hiding logic.

**Why:** Deferred deliberately during eng review (2026-08-25) to keep the
redesign moving. The coverage audit found **28 untested paths** and zero test
infrastructure exists — no vitest, jest, playwright, or test script.

**Highest-value single test:** `<Panel>` must never render without its border.
Surface contrast between `--card` and `--background` is **1.06:1**, so a
borderless panel is not merely ugly, it is invisible.

**Also critical:** the contact form's error path. Wiring the form to a real
service (see below) introduces a network failure mode that did not previously
exist — a regression under the standard regression rule.

**Coverage gaps recorded:** 13 code paths (primitive prop branches, form states,
Reveal observer cleanup) and 15 user flows (recruit journey, sponsor journey,
mobile nav sheet focus trap, empty/error states, reduced-motion).

**Depends on:** nothing. Can be added at any point.

---

## Image optimization
**What:** Convert `public/exec_images` from 21 full-size PNGs to WebP at display
size, and give the rewritten `ImageSlot` explicit `width`/`height`.

**Why:** Deferred during eng review (2026-08-25). Measured: **11MB across 21
files**, roughly 520KB each, rendered at thumbnail scale in the Team masthead.
This is the largest measurable performance problem on the site, and the redesign
does not touch it.

**Value:** A visitor scrolling to the Team section on a phone currently downloads
11MB. Conversion should land well under 500KB with no visible quality loss at the
sizes actually displayed.

**Cost:** Lossy — the original PNGs need a home before conversion runs.

**Bundles with:** the `ImageSlot` rewrite already required by Amendment 7e. Adding
`width`/`height` there also removes lazy-load layout shift.

**Depends on:** deciding where the originals live afterward.

---

## Font subsetting
**What:** Subset the display and mono faces to Latin, set `font-display: swap`,
preload the display face.

**Why:** Deferred during eng review (2026-08-25). Amendment 2 takes the site from
one font family to three. Unsubsetted variable fonts run ~100-300KB each, and
without `font-display` the largest type on the page can render invisibly while
loading.

**Value:** Config-level work, done once. Gets substantially harder to retrofit
once components depend on specific weights.

**Depends on:** open question 2 in the design doc — which display and mono faces.
Do this at the same moment you pick them.
