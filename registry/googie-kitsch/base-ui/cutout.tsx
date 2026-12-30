import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** Points round a zigzag seal. */
const TEETH = 24

/** A circle with a zigzag edge, as a path. */
function sealPath(): string {
  const corners = Array.from({ length: TEETH * 2 }, (_, place) => {
    const angle = (Math.PI * place) / TEETH
    const radius = place % 2 === 0 ? 50 : 44
    return `${(50 + radius * Math.cos(angle)).toFixed(1)} ${(50 + radius * Math.sin(angle)).toFixed(1)}`
  })
  return `M${corners.join("L")}Z`
}

/** Turns a seal one tooth for each number it counts. */
function turnFor(children: React.ReactNode): React.CSSProperties | undefined {
  const count = Number(children)
  return Number.isInteger(count) ? { rotate: `${(count * 360) / TEETH}deg` } : undefined
}

/** Every piece's outline, as a path in a 100 by 100 box. */
const OUTLINES = {
  board: "M2 2L97 4 99.5 98 0.5 92Z",
  slab: "M4 5L99.5 1 94 97 0.5 93Z",
  flag: "M6 2L99.5 7 93 97 0.5 99Z",
  sheet: "M5 2L99.5 3 95 90 0.5 98Z",
  strip: "M4 9L99.5 2 96 95 0.5 98Z",
  tilt: "M11 14L99 2 89 86 1 98Z",
  bar: "M0.2 5L99.8 1 99.8 97 0.2 99Z",
  pennant: "M0.5 3H56L99.5 50 56 97H0.5Z",
  kidney: "M1 66C1 40 18 17 35 16C48 15 56 23 68 12C80 0 97-2 99 22C101 50 90 77 73 84C59 89 48 90 37 96C19 105 1 92 1 66Z",
  egg: "M2 66C0 42 22 26 44 11C64-3 90-4 97 22C103 50 96 86 71 96C42 107 5 96 2 66Z",
  cloud: "M1 60C2 27 22 2 40 3C50 4 54 13 64 8C82-1 99 10 99 43C99 78 72 99 44 98C18 97 0 88 1 60Z",
  seal: sealPath(),
} as const

/** The big stars in a sky, by ink and place. */
const BURSTS = [
  ["cream", "6% 4%", "gold", "97% 92%"],
  ["gold", "95% 6%", "cream", "4% 96%"],
  ["cream", "93% 97%", "coral", "3% 8%"],
  ["coral", "96% 94%", "cream", "8% 2%"],
] as const

/** A number that differs from one placed piece to the next. */
function seedOf(id: string): number {
  return [...id].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7)
}

/** A patch of night, starting somewhere new in every piece. */
function Stars({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const seed = seedOf(React.useId())
  const [firstInk, firstPlace, secondInk, secondPlace] = BURSTS[seed % BURSTS.length]
  const night = {
    "--gk-drift": `${-(seed % 601)}px ${-(seed % 397)}px`,
    "--gk-first": `var(--gk-burst-${firstInk})`,
    "--gk-first-at": firstPlace,
    "--gk-second": `var(--gk-burst-${secondInk})`,
    "--gk-second-at": secondPlace,
    ...style,
  } as React.CSSProperties
  return <span aria-hidden className={classNames("gk-sky", className)} style={night} />
}

/** A printed piece behind its parent's content, with a cream edge. */
function Cutout({ shape, sky = false, className, style }: { shape: keyof typeof OUTLINES; sky?: boolean; className?: string; style?: React.CSSProperties }) {
  const id = React.useId()
  const clipped = { clipPath: `url("#${id}")` }
  return (
    <span aria-hidden className={classNames("gk-cut", className)} style={style}>
      {sky ? <Stars className="absolute inset-0" style={clipped} /> : <span className="gk-print absolute inset-0" style={clipped} />}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={OUTLINES[shape]} transform="scale(0.01)" />
        </clipPath>
        <path d={OUTLINES[shape]} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  )
}

export { Cutout, Stars, turnFor }
