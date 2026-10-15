import { cn } from "@/lib/utils"

/**
 * The Warhawk — drawn after the team logo: head facing right, feathers
 * swept back in green streaks edged white, a yellow hooked beak, and a
 * white brow slashed down over a narrowed eye. Colours are the
 * logo's own, fixed so the mark always matches it. It squints
 * every few seconds and lunges on hover; both stop under
 * prefers-reduced-motion. Decorative, so hidden from screen readers.
 */
export function Hawk({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 160"
      aria-hidden
      className={cn(
        "transition-transform duration-500 ease-out hover:translate-x-2 hover:rotate-3 motion-reduce:transition-none motion-reduce:hover:transform-none",
        className
      )}
    >
      <style>{`
        .hawk-eye { transform-box: fill-box; transform-origin: center; animation: hawk-squint 5s infinite; }
        @keyframes hawk-squint { 0%, 92%, 100% { transform: scaleY(1) } 96% { transform: scaleY(0.15) } }
        @media (prefers-reduced-motion: reduce) { .hawk-eye { animation: none } }
      `}</style>
      <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5">
        {/* Swept-back feather streaks, throat first so the crown overlaps. */}
        <g fill="#15803d" stroke="#e5e7eb">
          <path d="M176 100 C140 100 106 112 70 132 C118 122 152 120 184 114 Z" />
          <path d="M166 80 C126 72 82 78 36 100 C90 92 128 94 170 100 Z" />
          <path d="M166 60 C128 48 78 46 22 64 C78 64 120 70 162 82 Z" />
          <path d="M188 46 C148 24 96 18 14 30 C68 36 112 44 150 60 Z" />
        </g>
        {/* Face. */}
        <path
          fill="#0b2e1a"
          stroke="#e5e7eb"
          d="M146 50 C168 42 186 42 196 48 L196 92 C186 106 170 114 152 112 C162 96 162 72 146 50 Z"
        />
        {/* Beak: upper mandible with the hook, lower mandible, cere line. */}
        <path
          fill="#facc15"
          stroke="#a16207"
          d="M190 44 C206 44 222 50 230 62 C238 76 237 96 225 116 C224 102 220 93 213 91 C206 90 198 92 192 94 Z"
        />
        <path fill="#ca8a04" stroke="#a16207" d="M192 94 L212 91 C208 98 200 102 190 102 Z" />
        <path fill="none" stroke="#a16207" d="M196 50 C200 60 200 72 196 82" />
        <g className="hawk-eye">
          <path
            fill="#facc15"
            stroke="#0a0a0a"
            strokeWidth="1.5"
            d="M156 63 C168 63 181 67 192 74 C178 79 164 74 156 63 Z"
          />
          <circle cx="180" cy="71" r="3.2" fill="#0a0a0a" />
        </g>
        {/* Brow, drawn over the eye's top edge for the glare. */}
        <path
          fill="#e5e7eb"
          stroke="#e5e7eb"
          d="M138 46 C160 46 182 52 200 62 L196 68 C182 64 168 62 154 62 Z"
        />
        <path fill="none" stroke="#e5e7eb" opacity=".6" d="M160 82 C170 84 180 88 188 94" />
      </g>
    </svg>
  )
}
