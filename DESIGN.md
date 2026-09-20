# DESIGN.md — Team 2554 Warhawks

The design system for this site. It governs `src/index.css` and everything in
`src/components/`. If code and this file disagree, one of them is a bug.

Full rationale and review history:
`~/.gstack/projects/aadibhatia/aadibhatia-master-design-20260825-155122.md`

**Direction:** Schematic Monochrome. Near-black, hairline-structured, numeral-led,
with a technical-drawing framing language that a robotics team has actually
earned. Reviewed by `/plan-design-review` on 2026-08-25.

---

## The rules

1. **Near-black, never black.** `--background` is `oklch(0.145 0 0)` (`#0a0a0a`).
   Cards sit one step up. No gradient anywhere in the chrome.
2. **Hairlines are the structure.** 1px white at 8%. Card borders, in-card
   dividers, section separators, container-edge rails.
   `--card` vs `--background` is **1.06:1** — surfaces have no luminance
   separation, so a border is not optional on `<Panel>`. Without it the panel
   does not look flat, it disappears.
3. **Color is rationed to meaning.** `--up` and `--down` mark a value going up or
   down. Real sponsor logos keep their color. Everything else — every border,
   label, icon tile, button, pill — is gray. Color is never used to make
   something look nice.
4. **Cards have no shadow, no gradient, no glow.** Icon tiles are flat dark
   rounded squares with a plain icon. Never a gradient tile.
5. **Every panel leads with a number**, set large, heavy, and `tabular-nums`.
6. **Pills carry metadata** — rounded-full, hairline, 12px.
7. **Buttons come in a matched pair** — light primary, dark hairline secondary,
   both with a trailing glyph. Never a bare label.
8. **Two text tiers only.** No third gray.
9. **Decoration must be content-bearing.** If it doesn't carry information, it
   is not allowed. This is the line between this design and the reverted one.

## Tokens (dark only — there is no light theme)

```css
--background: oklch(0.145 0 0);   --card:  oklch(0.185 0 0);
--secondary:  oklch(0.24  0 0);   --muted: oklch(0.24  0 0);
--foreground: oklch(0.985 0 0);   --muted-foreground: oklch(0.68 0 0);
--border:     oklch(1 0 0 / 8%);  --input: oklch(1 0 0 / 12%);
--ring:       oklch(0.60 0 0);
--primary:    oklch(0.97 0 0);    --primary-foreground: oklch(0.16 0 0);
--up:         oklch(0.75 0.16 150);  /* positive delta only */
--down:       oklch(0.68 0.19 22);   /* negative delta only */
--radius:     0.75rem;
/* --team: reserved. One accent slot, added later, meaning-bearing only. */
```

Measured contrast (WCAG, sRGB) — all pass AA for body text:

| Token | Hex | vs bg | vs card |
|---|---|---|---|
| `--foreground` | `#fafafa` | 18.96 | 17.85 |
| `--muted-foreground` | `#989898` | 6.87 | 6.47 |
| `--ring` | `#808080` | 5.01 | 4.72 |
| `--up` | `#55c975` | 9.47 | 8.91 |
| `--down` | `#f75c61` | 6.29 | 5.92 |

`--up` / `--down` are never the only signal — always paired with a sign or arrow.

## Type

Two pinned faces, both self-hosted via `@fontsource`. **No fallback chains** —
the mono in particular must not vary by platform.

- **Display** (headline, `<Stat>` numerals, the `2554` anchor): a tight grotesk.
- **Body**: Inter.
- **Mono** (title block, pills, labels, all metadata): one pinned real face.

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Display | `clamp(2.5rem, 5.5vw, 4rem)` | 700 | −0.03em, lh 1.06 |
| H2 | `clamp(1.75rem, 2.8vw, 2.25rem)` | 700 | −0.02em, lh 1.15 |
| Panel title | 17px | 600 | −0.01em |
| Stat numeral | `clamp(1.75rem, 2.5vw, 2.5rem)` | 700 | −0.02em, `tabular-nums` |
| Body | 16px | 400 | lh 1.6, ≤55ch, `--muted-foreground` |
| Stat label | 13px | 400 | `--muted-foreground` |
| Pill / meta | 12px | 500 | +0.01em |

Headline: max three lines at any breakpoint, two preferred. Two-tone emphasis
puts **distinctive** words in white and the generic phrase in
`--muted-foreground` — never inverted.

## Space & breakpoints

4px base: 4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128. Section padding 96px mobile
/ 128px desktop. Container max 1120px, gutter 24px.

```
sm  640px   Rail hides below this
md  768px   Hero goes single-column; composition below the copy
lg  1024px  Team masthead regains role column; Sponsors 2 -> 3 columns
xl  1280px  Container reaches 1120px and stops
```

## The five primitives

`src/components/schematic/` — these *are* the system. Anything that looks like a
card, a chip, or a stat must go through them.

| Component | Job |
|---|---|
| `<Rail>` | Container-edge hairlines + 45°-rotated diamond nodes. Takes an explicit inset and sits OUTSIDE the text column — below ~1168px the container is gutter-bound and a rail "at the edge" lands on the text. `aria-hidden`. |
| `<Panel>` | The card. Border is mandatory (see rule 2). No shadow. Takes `tilt` (−11° to +9°) and `scale` (0.8–1.1) for the hero orbit — composition-level only, never per-section decoration. |
| `<Stat>` | Numeral + label + optional delta + optional pill. |
| `<Pill>` | Metadata chip. Variants: default, tag, delta. |
| `<LogoRow>` | Desaturated sponsor logo strip, brightening on hover. Logos are being collected; falls back to set names as type until they land. |
| ~~`<IconTile>`~~ | **Cut** — no consumer. The rule survives: never a gradient icon tile, anywhere. |

The system is five primitives. `<Connector>` was specified and cut — static SVG paths cannot know panel
positions and rendered as stray marks. Do not reintroduce without measured
anchors and a `ResizeObserver`.

## Pages

The site is four routes, not one scroll. Everything used to live on the front
page, which meant the front page argued for nothing in particular.

| Route | Job |
|---|---|
| `/` | Who we are, why it matters, what we build. Nothing else. |
| `/journey` | How a season runs, the four subteams, the full award history. |
| `/team` | The executive board. |
| `/press` | Every article, each linked to the real thing. |

Client-side routing (`react-router-dom`, `BrowserRouter`). Static hosts need an
SPA fallback: `public/_redirects` covers Netlify, `vercel.json` covers Vercel,
and the build copies `index.html` to `404.html` for GitHub Pages.

## Section layouts (each avoids one named slop pattern)

| Section | Page | Audience | Job | Layout (not this) |
|---|---|---|---|---|
| Hero | `/` | both | Identify + two paths | **Orbit**: centred type, four large photo tiles ringing it at varied tilt and scale, `2554` tile breaking the plane. The tiles carry the team mark, Hack.JPS, STEM day, and the VisualEyes broadcast — each captioned in mono so the image is evidence, not decoration. |
| Impact | `/` | both | Why the club matters | Four bare figures on a hairline grid, then ONE project told properly (not a six-thumbnail outreach grid) |
| Robot | `/` | both | Prove we build | One wide photo band + a spec row. Both data-gated — see `robot` in `src/data/site.ts` |
| Events | `/` | recruit | First contact | A three-across strip, no imagery. Events are something we run, not the headline |
| Sponsors | `/` | sponsor | Who backs us | Patrons wall in one frame (not logo tiles) |
| Join | `/` | recruit | Convert | Last section, promoted out of 8th place |
| Season arc | `/journey` | recruit | Show the work | Numbered ledger rows (not 5 icon cards) |
| Subteams | `/journey` | recruit | Show the craft | Numbered ledger rows (not 4 icon cards) |
| Awards | `/journey` | sponsor | Credibility | Year-grouped ledger (not badge tiles) |
| Board | `/team` | both | Names and faces | Masthead credits table (not an avatar grid) |
| Press | `/press` | sponsor | Credibility | Editorial cards, every one linked out |
| Footer | all | both | Complete index | Masthead columns under an oversized `2554` |

Nav keeps four links plus a primary **Join** button. The footer is the complete
index. It links nothing back to `jpsrobotics2554.org` — this site IS that site.

**The season section is gone.** It hard-coded REBUILT, the 2026 game. A section
whose whole job is "prove it's current" goes stale faster than anything else on
the site, and it did. The current-season signal now lives where it cannot rot:
Impact's seasons-competed figure and the award ledger, both derived from data.
(The hero's tick strip carried that signal until the hero went to photographs;
the derived figures survived the change, the chart did not.)

## Motion

150ms hover, 200ms hero entrance, `cubic-bezier(0.16, 1, 0.3, 1)`. Exactly one
entrance animation, once. Everything else is hover/focus.
`prefers-reduced-motion` disables all of it.

## Accessibility

- All text tokens clear AA (table above). Never rely on color alone.
- `:focus-visible` ring on every interactive element.
- `<Rail>` decoration is `aria-hidden`.
- Touch targets ≥44px.
- One `h1`, section `h2`s, logical heading order.
- Empty states **hide their section** rather than announce absence.

## The test

Put it beside linear.app or the shadcn/studio blocks it came from. If any section
could appear unchanged in another AI-generated site, redesign it until it
couldn't.

## Composition rules (from /design-shotgun, 6 rounds)

1. **A large decorative numeral needs a reserved empty region.** Placed behind
   content it collides every time. Proven across five separate placements.
2. **Cards may crop at the viewport edge, never past their own label.** The
   reference crops cards; it never makes one unreadable.
3. **Chart bars: 9px wide, 9px gap.** Wider bars read as squares, not bars.
4. **Two-tone headline: the distinctive word takes white, the generic word takes
   `--muted-foreground`.** Never inverted. `THE` is gray; `WARHAWKS` is white.
5. **Exactly one element on the site carries a drop shadow** — the `2554` tile
   that breaks the plane above the hero headline. Nothing else.

Locked hero: `~/.gstack/projects/aadibhatia/designs/hero-anchor-20260825/APPROVED-hero.html`
