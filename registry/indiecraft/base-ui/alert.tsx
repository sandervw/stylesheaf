"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"
import { Clay } from "./clay"

const alertVariants = cva(
  "group/alert ic-ink relative grid w-full gap-1 text-left text-lg has-data-[slot=alert-action]:pr-24 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:translate-y-3 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-7",
  {
    variants: {
      variant: {
        default: "ic-white",
        destructive: "ic-red",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A notice: a string of clay flags over a clay note. */
function Alert({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      role="alert"
      className={classNames(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

/** Sizes in pixels: a flag, a gap between words, and rope ends. */
const FLAG = 25
const GAP = 11
const ROPE_END = 13
/** How far a rope sags, as a share of its length. */
const SAG = 0.05
const STEEPEST = 9

/** How long a rope these words need. */
function ropeLength(words: string[]): number {
  return words.join("").length * FLAG + (words.length - 1) * GAP + 2 * ROPE_END
}

/** A word cut into pieces that each fit a rope. */
function piecesOf(word: string, width: number): string[] {
  const letters = Array.from(word)
  const most = Math.max(1, Math.floor((width - 2 * ROPE_END) / FLAG))
  if (letters.length <= most) return [word]
  return Array.from({ length: Math.ceil(letters.length / most) }, (_, place) =>
    letters.slice(place * most, (place + 1) * most).join("")
  )
}

/** Splits words into ropes that fit the width. */
function ropesOf(text: string, width: number): string[][] {
  const ropes: string[][] = []
  const words = text.split(/\s+/).filter(Boolean)
  for (const word of words.flatMap((whole) => piecesOf(whole, width))) {
    const rope = ropes.at(-1)
    if (rope && ropeLength([...rope, word]) <= width) rope.push(word)
    else ropes.push([word])
  }
  return ropes
}

/** One rope of flags, a letter on each. */
function Bunting({ words }: { words: string[] }) {
  const length = ropeLength(words)
  const sag = length * SAG
  const flags = words.flatMap((word, place) => {
    const before = words.slice(0, place).join("").length * FLAG + place * GAP
    return Array.from(word, (letter, step) => ({ letter, left: ROPE_END + before + step * FLAG }))
  })
  const curve = `M4 5Q${length / 2} ${5 + 2 * sag} ${length - 4} 5`
  return (
    <span className="relative block" style={{ width: length, height: 56 + sag }}>
      <svg width={length} height={12 + sag} className="absolute overflow-visible" fill="none" strokeLinecap="round">
        <path d={curve} stroke="#a9744a" strokeWidth="4.5" />
        <path d={curve} stroke="#e6c7a0" strokeWidth="3" strokeDasharray="3 2" strokeLinecap="butt" />
        {[5, length - 5].map((knot) => (
          <g key={knot}>
            <circle cx={knot} cy="5" r="6" fill="#b98a5c" />
            <path d={`M${knot - 5} 3q5 -5 10 0M${knot - 5} 7q5 -4 10 0`} stroke="#ecd0a8" strokeWidth="2.2" />
          </g>
        ))}
      </svg>
      {flags.map(({ letter, left }, place) => {
        const along = (left + FLAG / 2) / length
        const style = {
          left,
          top: `${(4 + sag * Math.sin(Math.PI * along)).toFixed(1)}px`,
          "--ic-tilt": `${(Math.cos(Math.PI * along) * STEEPEST).toFixed(1)}deg`,
          "--ic-grain-x": `${place * -37}px`,
          animationDelay: `${place * 35}ms`,
        } as React.CSSProperties
        return (
          <span key={place} className="ic-bunting-flag" style={style}>
            <span className="ic-cloth">{letter}</span>
          </span>
        )
      })}
    </span>
  )
}

/** The alert's heading; plain text is strung up as bunting. */
function AlertTitle({ className, children, ...props }: React.ComponentProps<"div">) {
  const title = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(Infinity)
  React.useEffect(() => {
    if (!title.current) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(title.current)
    return () => observer.disconnect()
  }, [])
  const text = typeof children === "string" ? children : undefined
  return (
    <div
      ref={title}
      data-slot="alert-title"
      className={classNames("ic-bunting min-w-0 text-[22px] group-has-[>svg]/alert:col-start-2", className)}
      {...props}
    >
      {text === undefined ? (
        children
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden>
            {ropesOf(text, width).map((words, place) => (
              <Bunting key={place} words={words} />
            ))}
          </span>
        </>
      )}
    </div>
  )
}

/** The alert's message, on a slab of white clay. */
function AlertDescription({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={classNames(
        "relative isolate rounded-[28px] px-6 py-4 leading-snug text-balance group-has-[>svg]/alert:col-start-2 group-data-[variant=destructive]/alert:text-ic-error md:text-pretty [&_a]:ic-link [&_a]:focus-visible:ic-focus [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    >
      <Clay size="sm" />
      {children}
    </div>
  )
}

/** A control pinned to the alert's corner. */
function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-action" className={classNames("absolute top-1 right-0", className)} {...props} />
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
