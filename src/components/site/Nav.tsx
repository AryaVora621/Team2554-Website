import * as React from "react"
import { Menu } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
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
  const { pathname } = useLocation()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  /** A page link is current when the pathname matches. Hash links
   *  (`/#sponsors`) point into the front page and are never marked —
   *  scroll position, not the route, decides where you are there. */
  const isCurrent = (href: string) => !href.includes("#") && pathname === href

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-200",
        scrolled ? "bg-background/80 border-b backdrop-blur-md" : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src={warhawksLogo} alt="The Warhawks — home" className="h-10 w-auto object-contain" />
          <span className="eyebrow text-[0.7rem]">2554</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              to={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={cn(
                "eyebrow transition-colors hover:text-foreground",
                isCurrent(item.href) && "text-foreground"
              )}
            >
              <span
                className={cn(
                  "mr-1.5",
                  isCurrent(item.href) ? "accent-text" : "text-muted-foreground/50"
                )}
                style={
                  isCurrent(item.href)
                    ? ({ ["--accent"]: "var(--c-season)" } as React.CSSProperties)
                    : undefined
                }
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </Link>
          ))}
          <Button size="sm" nativeButton={false} render={<Link to="/#contact" />}>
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
              {/* Every item closes the sheet — on a router the panel does
                  not unmount on navigation the way a full page load used
                  to close it. */}
              <nav className="flex flex-col gap-1 px-4">
                <SheetClose render={<Link to="/" className="border-b py-3 text-sm" />}>
                  Home
                </SheetClose>
                {nav.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={<Link to={item.href} className="border-b py-3 text-sm" />}
                  >
                    {item.label}
                  </SheetClose>
                ))}
                <SheetClose
                  render={
                    <Button
                      className="mt-4"
                      nativeButton={false}
                      render={<Link to="/#contact" />}
                    />
                  }
                >
                  Join the team
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
