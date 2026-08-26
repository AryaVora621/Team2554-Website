import * as React from "react"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { nav } from "@/data/site"
import warhawksLogo from "../../../images/Warhawks.png"

export function Nav() {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-200",
        scrolled ? "border-b bg-background/80 backdrop-blur-md" : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-6">
        <a href="#top" className="flex shrink-0 items-center gap-2">
          <img
            src={warhawksLogo}
            alt="The Warhawks"
            className="h-10 w-auto object-contain"
          />
          <span className="eyebrow text-[0.7rem]">2554</span>
        </a>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className="eyebrow transition-colors hover:text-foreground"
            >
              <span className="mr-1.5 text-muted-foreground/50">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          ))}
          <Button size="sm" nativeButton={false} render={<a href="#contact" />}>
            Join the team
          </Button>
        </nav>

        <div className="ml-auto lg:hidden">
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Open menu" />}>
              <Menu />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="flex items-baseline gap-2">
                  The Warhawks <span className="eyebrow">2554</span>
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="border-b py-3 text-sm hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}
                <Button className="mt-4" nativeButton={false} render={<a href="#contact" />}>
                  Join the team
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
