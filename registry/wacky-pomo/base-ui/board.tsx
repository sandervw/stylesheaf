import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import "./display.css"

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

type Point = readonly [number, number]

/** The ribbons' uneven edges, top to bottom, in a 1152 by 96 box. */
const RIBBON_EDGES: readonly (readonly Point[])[] = [
  [[0, 20], [200, 4], [430, 20], [660, 46], [880, 32], [1050, 10], [1152, 20]],
  [[0, 50], [210, 36], [440, 48], [670, 78], [890, 64], [1060, 40], [1152, 50]],
  [[0, 80], [230, 70], [460, 80], [690, 95], [900, 92], [1060, 72], [1152, 82]],
]

/** A smooth curve through the points, after the first one. */
function curveThrough(points: readonly Point[]): string {
  const pointAt = (place: number) => points[Math.min(Math.max(place, 0), points.length - 1)]
  return points.slice(1).map((end, place) => {
    const [before, start, after] = [pointAt(place - 1), pointAt(place), pointAt(place + 2)]
    const first = [start[0] + (end[0] - before[0]) / 6, start[1] + (end[1] - before[1]) / 6]
    const second = [end[0] - (after[0] - start[0]) / 6, end[1] - (after[1] - start[1]) / 6]
    return `C${first.join(" ")} ${second.join(" ")} ${end.join(" ")}`
  }).join("")
}

/** The band between two edges, as a closed path. */
function ribbon(top: readonly Point[], bottom: readonly Point[]): string {
  const back = [...bottom].reverse()
  return `M${top[0].join(" ")}${curveThrough(top)}L${back[0].join(" ")}${curveThrough(back)}Z`
}

/** Uneven periwinkle and yellow ribbons that wave across the wall. */
function Wave({ className }: { className?: string }) {
  const [top, middle, bottom] = RIBBON_EDGES
  return (
    <svg aria-hidden data-slot="wave" viewBox="0 0 1152 96" preserveAspectRatio="none" className={classNames("block h-24 w-full", className)}>
      <path d={ribbon(top, middle)} fill="var(--color-wp-periwinkle)" />
      <path d={ribbon(middle, bottom)} fill="var(--color-wp-yellow)" />
    </svg>
  )
}

export { Board, Porthole, Wave }
