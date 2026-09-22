import { cn } from "@/lib/utils"

type Logo = { name: string; logo?: string; logoInvert?: boolean }

type LogoRowProps = {
  label?: string
  items: readonly Logo[]
  className?: string
}

/**
 * Desaturated sponsor strip under a hairline.
 *
 * Renders a logo image where one exists and the sponsor's set name where
 * it does not, so the row is correct at every stage of collecting assets.
 * Grayscale at rest, brightening on hover.
 *
 * Renders NOTHING when items is empty — an empty section is hidden, never
 * announced. A team with six sponsors should look like it has six, not
 * like it lost one.
 */
export function LogoRow({ label = "Supported by", items, className }: LogoRowProps) {
  if (items.length === 0) return null

  return (
    <div className={cn("border-t pt-5", className)}>
      <p className="eyebrow mb-3.5">{label}</p>
      <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
        {items.map((s) => (
          <li
            key={s.name}
            className="opacity-40 grayscale transition-opacity duration-150 hover:opacity-70"
          >
            {s.logo ? (
              <img src={s.logo} alt={s.name} height={20} className={cn("h-5 w-auto", s.logoInvert && "invert")} />
            ) : (
              <span className="text-sm font-semibold tracking-tight">{s.name}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
