import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** Leaning four-sided planes with no right angle, in a 100 box. */
const PLANES = [
  "M1 4L99 0.5 97 97 3 99.5Z",
  "M3 0.5L97 5 99.5 95 0.5 99Z",
  "M0.5 7L96 0.5 99.5 99 4 93Z",
  "M5 2L99.5 0.5 94 99.5 0.5 95Z",
  "M2 0.5L99.5 8 96 92 0.5 99.5Z",
  "M0.5 2L94 6 99.5 99 6 96Z",
] as const

/** Planes that lean harder, for small tags and buttons. */
const TAGS = [
  "M3 8L99.5 0.5 96 92 0.5 99.5Z",
  "M0.5 0.5L97 9 99.5 99.5 4 91Z",
  "M6 3L99.5 10 93 99.5 0.5 90Z",
  "M0.5 10L95 0.5 99.5 88 5 99.5Z",
] as const

/** A number that differs from one placed board to the next. */
function seedOf(id: string): number {
  return [...id].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7)
}

/** A painted plane behind its parent's content; `outline` sets its own corners. */
function Board({ lean = "plane", outline, className }: { lean?: "plane" | "tag"; outline?: string; className?: string }) {
  const id = React.useId()
  const planes = lean === "tag" ? TAGS : PLANES
  const path = outline ?? planes[seedOf(id) % planes.length]
  return (
    <span aria-hidden data-slot="board" className={classNames("wp-board", className)}>
      <span style={{ clipPath: `url("#${id}")` }} />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={path} transform="scale(0.01)" />
        </clipPath>
        <path d={path} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  )
}

/** A round hole punched through the wall, rimmed in yellow. */
function Porthole({ className }: { className?: string }) {
  return <span aria-hidden data-slot="porthole" className={classNames("wp-porthole block", className)} />
}

/** Periwinkle and yellow ribbons that wave across the wall. */
function Wave({ className }: { className?: string }) {
  const crests = "q 75 -20 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0 t 150 0"
  return (
    <svg aria-hidden data-slot="wave" viewBox="0 0 1200 80" preserveAspectRatio="none" className={classNames("block h-16 w-full", className)}>
      <path d={`M-10 28 ${crests}`} fill="none" stroke="var(--color-wp-periwinkle)" strokeWidth="23" />
      <path d={`M-10 50 ${crests}`} fill="none" stroke="var(--color-wp-yellow)" strokeWidth="23" />
    </svg>
  )
}

export { Board, Porthole, Wave }
