import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { LogoMarquee, Panel } from "@/components/schematic"
import { cn } from "@/lib/utils"
import { sponsors, team } from "@/data/site"

// Hero-sized derivatives, not the originals. These four load eagerly and
// above the fold; the full-size sources (VisualEyes alone is 1.6 MB) stay
// for the sections further down the page, which lazy-load. Regenerate with:
// sips -Z 900 -s format jpeg -s formatOptions 70 <src> --out <dst>
import warhawksLogo from "../../../images/Warhawks.png"
import hackJpsImage from "../../../images/hero/hackjps.jpg"
import stemDayImage from "../../../images/hero/stemday.jpg"
import visualEyesImage from "../../../images/hero/visualeyes.jpg"

/**
 * Hero — orbit arrangement with photo tiles.
 *
 *            ┌────┐  2554 tile (only drop shadow on the site)
 *  ┌──────┐  └────┘        ┌──────┐     Four large photographs ring
 *  │ logo │                │ hack │     the type. The tiles are the
 *  └──────┘  THE           └──────┘     evidence — a robot on the
 *            WARHAWKS                   track, a hackathon, national
 *  ┌──────┐  John P. Stevens ┌──────┐   news — so the hero stops
 *  │ stem │  [Join][Sponsor] │ news │   asserting and starts showing.
 *
 * These were four chart cards (founded / district / seasons / awards).
 * Those figures still live on the front page — Impact carries seasons,
 * the match count, and recent awards — so the hero can stay visual.
 *
 * Below lg the orbit collapses to a plain grid beneath the copy —
 * absolute positioning has nowhere to go on a phone.
 */

type Tile = {
  key: string
  src: string
  alt: string
  /** Mono caption burned into the photo's bottom edge. */
  caption: string
  meta: string
  /** `contain` is for the logo — a 156px asset must never be upscaled. */
  fit?: "cover" | "contain"
  /** object-position, for photos whose subject is not dead centre. */
  position?: string
  /** Orbit slot: position, tilt, scale. Ignored below lg. */
  pos: string
  aspect: string
  tilt: number
  scale: number
}

const tiles: Tile[] = [
  {
    key: "logo",
    src: warhawksLogo,
    alt: "The Warhawks, FRC Team 2554",
    caption: "Team 2554",
    meta: "Est. 2008",
    fit: "contain",
    pos: "lg:absolute lg:top-[9%] lg:left-4 lg:w-[214px] xl:left-4 xl:w-[286px] 2xl:left-[4%] 2xl:w-[312px]",
    aspect: "aspect-[16/10]",
    tilt: -9,
    scale: 1,
  },
  {
    key: "hackjps",
    src: hackJpsImage,
    alt: "The Hack.JPS opening screen at John P. Stevens High School",
    caption: "Hack.JPS",
    meta: "Student hackathon",
    pos: "lg:absolute lg:top-[6%] lg:right-4 lg:w-[232px] xl:right-2 xl:w-[326px] 2xl:right-[3%] 2xl:w-[360px]",
    aspect: "aspect-[4/3]",
    tilt: 8,
    scale: 0.95,
  },
  {
    key: "stemday",
    src: stemDayImage,
    alt: "The 2554 competition robot driving the track at the school STEM day",
    caption: "STEM Day",
    meta: "Edison, NJ",
    pos: "lg:absolute lg:bottom-[7%] lg:left-4 lg:w-[240px] xl:left-[2%] xl:w-[344px] 2xl:left-[5%] 2xl:w-[382px]",
    aspect: "aspect-[4/3]",
    tilt: 5,
    scale: 1.03,
  },
  {
    key: "visualeyes",
    src: visualEyesImage,
    alt: "Cheddar News covering VisualEyes, the team's AI wearable for the blind",
    caption: "VisualEyes",
    meta: "Cheddar News",
    // The source frame is a broadcast still whose own chyron runs along
    // the bottom edge and would fight this tile's caption. A 16/7 box is
    // wider than the 16/9 source, so cover crops vertically; anchoring
    // the crop to the top drops the burned-in banner off the tile.
    position: "object-top",
    pos: "lg:absolute lg:right-4 lg:bottom-[11%] lg:w-[268px] xl:right-[2%] xl:w-[352px] 2xl:right-[6%] 2xl:w-[384px]",
    aspect: "aspect-[16/7]",
    tilt: -6,
    scale: 0.94,
  },
]

/**
 * A photo tile. The image IS the card — no padding, no chart, no
 * copy above it. The only text is a mono caption on a bottom scrim,
 * which is what keeps the tile content-bearing rather than
 * decorative (DESIGN.md rule 9): every tile says what it shows.
 *
 * width/height are intrinsic so a decoding image cannot shift the
 * orbit as it lands.
 */
function PhotoTile({ tile, className }: { tile: Tile; className?: string }) {
  const contain = tile.fit === "contain"

  return (
    <figure
      className={cn(
        "group relative overflow-hidden",
        // A logo needs a surface to sit on; a photograph supplies its own.
        contain && "bg-secondary",
        tile.aspect,
        className
      )}
    >
      <img
        src={tile.src}
        alt={tile.alt}
        width={640}
        height={480}
        className={cn(
          "absolute inset-0 h-full w-full transition-transform duration-500 ease-out",
          contain
            ? // Held at the asset's own width: the mark is 156px wide and
              // goes soft the moment it is asked to fill a 350px tile.
              "mx-auto max-w-[min(58%,190px)] object-contain p-6 group-hover:scale-[1.03]"
            : "object-cover group-hover:scale-[1.04]",
          tile.position
        )}
      />

      <figcaption className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-3 bg-linear-to-t from-black/85 via-black/45 to-transparent px-4 pt-12 pb-3.5">
        <span className="mono text-[11px] font-medium tracking-[0.13em] text-white uppercase">
          {tile.caption}
        </span>
        <span className="mono text-[10px] tracking-[0.08em] text-white/55 uppercase">
          {tile.meta}
        </span>
      </figcaption>
    </figure>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b">
      <div className="relative min-h-[38rem] py-20 lg:min-h-[46rem] lg:flex lg:items-center lg:justify-center">
        {/*
          Card layer is a SIBLING of the text container, not a child.
          It deliberately uses the full hero canvas: putting a max-width on
          this layer makes the tiles jump inward once the viewport crosses
          that cap and breaks the edge-cropped orbit composition.
        */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {tiles.map((t) => (
            <Panel
              key={t.key}
              tilt={t.tilt}
              scale={t.scale}
              className={cn("pointer-events-auto overflow-hidden rounded-[20px] p-0", t.pos)}
            >
              <PhotoTile tile={t} />
            </Panel>
          ))}
        </div>

        <div className="hero-rise relative z-20 mx-auto w-full max-w-6xl px-6 text-center lg:w-[640px]">
          {/*
            In NORMAL FLOW, not absolutely positioned.

            As an absolute element the flex centring could not see it, so
            items-center balanced the text block alone and the composition
            sat 51px high. Compensating with padding just trades one magic
            number for another. In flow, the tile is part of what gets
            centred and the balance is structural.
          */}
          <div
            aria-hidden
            className="bg-secondary z-10 mx-auto mb-9 hidden size-[88px] -rotate-[13deg] place-items-center rounded-[22px] border shadow-[0_26px_52px_-20px_#000] lg:grid"
          >
            <div className="text-center">
              <div className="mono text-[15px] font-semibold">{team.number}</div>
              <div className="mono mt-0.5 text-[8.5px] tracking-[0.14em] text-[var(--amber)]">
                FRC
              </div>
            </div>
          </div>

          <p className="eyebrow">
            FIRST Robotics · Team {team.number} ·{" "}
            <span className="text-up">{team.location}</span>
          </p>
          <h1 className="text-display mt-6 text-[clamp(2.4rem,9vw,5.4rem)]">
            <span className="dim">The</span> Warhawks
          </h1>
          <p className="text-muted-foreground mx-auto mt-5 max-w-lg text-lg text-pretty">
            {team.school}'s robotics team. We build a competition robot in six weeks — and
            spend the rest of the year getting other people into engineering.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="btn-red"
              nativeButton={false}
              render={<Link to="/join" />}
            >
              Join the team
              <ArrowRight className="opacity-50" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link to="/#sponsors" />}
            >
              Sponsor us
              <ArrowUpRight className="opacity-50" />
            </Button>
          </div>

          {/* Below lg the orbit has nowhere to go, so the same photos
              render as a plain stacked grid beneath the copy. */}
          {/* items-start: each tile keeps its own aspect ratio, so a
              stretched grid row would leave bare card under the photo. */}
          <div className="mt-12 grid items-start gap-4 sm:grid-cols-2 lg:hidden">
            {tiles.map((t) => (
              <Panel key={t.key} className="overflow-hidden rounded-[20px] p-0">
                <PhotoTile tile={t} />
              </Panel>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t py-9">
        <LogoMarquee items={sponsors} duration={44} />
      </div>
    </section>
  )
}
