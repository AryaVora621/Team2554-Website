import * as React from "react"
import { Calendar, Search } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Reveal } from "@/components/site/Reveal"
import { sectionColor } from "@/data/site"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { galleryImages } from "@/data/gallery"
import { Seo } from "@/components/site/Seo"

/**
 * /gallery — ported 1:1 from the team's previous site
 * (app/gallery/page.tsx): a green banner header, a filter row
 * (search + year + month + count, hidden on mobile), and a boxy
 * 4:3 grid whose captions slide up over a gradient on hover.
 * Adapted only where the stacks differ: next/image → <img>,
 * hardcoded neutrals → this site's tokens.
 */

const months = [
  "All Months",
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

const years = ["All Years", "2024", "2023", "2022", "2021"]

function GalleryImage({
  src,
  alt,
  caption,
  date,
}: {
  src: string
  alt: string
  caption: string
  date: string
}) {
  return (
    <div className="group bg-card border-border/60 hover:border-border relative overflow-hidden rounded-2xl border transition-colors">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Touch screens have no hover, so below md the caption is
            simply there; from md up it keeps the hover slide-up. */}
        <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/90 via-black/50 to-transparent p-5 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
          <h3 className="mb-1 font-semibold tracking-tight text-white transition-transform duration-300 md:translate-y-4 md:group-hover:translate-y-0">
            {alt}
          </h3>
          <p className="mb-2 text-sm text-white/75 transition-transform duration-300 delay-75 md:translate-y-4 md:group-hover:translate-y-0">
            {caption}
          </p>
          <p className="text-xs text-white/55 transition-transform duration-300 delay-100 md:translate-y-4 md:group-hover:translate-y-0">
            {date}
          </p>
        </div>
      </div>
    </div>
  )
}

export function GalleryPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedYear, setSelectedYear] = React.useState("All Years")
  const [selectedMonth, setSelectedMonth] = React.useState("All Months")

  const filteredImages = React.useMemo(() => {
    return galleryImages.filter((image) => {
      const matchesSearch =
        image.alt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.category.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesYear =
        selectedYear === "All Years" || image.year.toString() === selectedYear

      const matchesMonth =
        selectedMonth === "All Months" || months[image.month] === selectedMonth

      return matchesSearch && matchesYear && matchesMonth
    })
  }, [searchQuery, selectedYear, selectedMonth])

  return (
    <div
      className="min-h-screen"
      style={{ ["--accent"]: sectionColor.team } as React.CSSProperties}
    >
      <Seo page="gallery" />
      {/* Same masthead voice as /team, /press, and /sponsors: a
          full-width two-tone .cta-display headline, no rule beneath. */}
      <header>
        <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-6 sm:pt-24 sm:pb-8">
          <Reveal>
            <h1 className="cta-display text-[clamp(1.75rem,3.6vw,2.75rem)]">
              Life as a Warhawk
            </h1>
            <p className="text-muted-foreground mt-4 max-w-2xl text-lg text-pretty">
              Some of our favorite photos from the lab, competitions, and
              everywhere in between.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="border-b pb-16 sm:pb-20">
        <div className="mx-auto w-full max-w-6xl px-6 pt-8 sm:pt-10">
          {/* Filters — one row at every width: the search field takes
              the remaining space and the two selects stay compact
              beside it. */}
          <div className="mb-8 flex items-center gap-2 md:gap-4">
            <div className="relative min-w-0 flex-1">
              <Search className="text-muted-foreground absolute top-1/2 left-3 size-5 -translate-y-1/2" />
              <Input
                type="text"
                placeholder="Search gallery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                // text-base below md stops iOS Safari zooming the page
                // when the field takes focus; md+ keeps the shadcn size.
                className="pl-10 text-base md:text-sm"
              />
            </div>

            <Select
              value={selectedYear}
              onValueChange={(v) => setSelectedYear(v ?? "All Years")}
            >
              <SelectTrigger className="w-auto shrink-0 md:w-[140px]">
                <Calendar className="text-muted-foreground mr-1 hidden size-4 md:block" />
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={selectedMonth}
              onValueChange={(v) => setSelectedMonth(v ?? "All Months")}
            >
              <SelectTrigger className="w-auto shrink-0 md:w-[160px]">
                <SelectValue placeholder="Month" />
              </SelectTrigger>
              <SelectContent>
                {months.map((month) => (
                  <SelectItem key={month} value={month}>
                    {month}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredImages.map((image) => (
                <GalleryImage
                  key={image.id}
                  src={image.src}
                  alt={image.alt}
                  caption={image.caption}
                  date={image.date}
                />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-muted-foreground text-lg">
                No images found matching your filters.
              </p>
              <p className="text-muted-foreground/70 mt-2 text-sm">
                Try adjusting your search or filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
