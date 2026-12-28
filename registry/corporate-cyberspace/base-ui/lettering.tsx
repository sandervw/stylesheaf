import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import "./lettering.css"

/** The share of a lone word drawn in hairline. */
const HAIR_SHARE = 0.36
/** Sideways blur, in letter widths. */
const BLUR = 0.11

type Trail = "near" | "far" | "both"

/** Joins neighbouring text, so each run is lettered as one name. */
function textRuns(children: React.ReactNode): React.ReactNode[] {
  const runs: React.ReactNode[] = []
  for (const child of React.Children.toArray(children)) {
    const text = typeof child === "number" ? String(child) : child
    const last = runs.at(-1)
    if (typeof text === "string" && typeof last === "string") {
      runs[runs.length - 1] = last + text
    } else {
      runs.push(text)
    }
  }
  return runs
}

/** Splits a name into its hairline start and ultra-black end. */
function splitName(name: string): [hair: string, heavy: string] {
  const lastGap = name.lastIndexOf(" ")
  const cut = lastGap === -1 ? Math.floor(name.length * HAIR_SHARE) : lastGap + 1
  return [name.slice(0, cut), name.slice(cut)]
}

/** A blurred copy of some letters, sliding out sideways. */
function Ghost({ letters, className }: { letters: string; className?: string }) {
  const id = React.useId()
  return (
    <span aria-hidden className={classNames("cc-ghost", className)}>
      <svg className="absolute size-0">
        <filter id={id} x="-0.5" y="0" width="2" height="1" primitiveUnits="objectBoundingBox">
          <feGaussianBlur stdDeviation={`${BLUR / letters.length} 0.003`} result="blur" />
          <feTurbulence type="fractalNoise" baseFrequency=".004 .22" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.5 0 0 .12" />
          <feComposite in="blur" operator="in" />
        </filter>
      </svg>
      <span className="cc-slide">
        <span data-letters={letters} style={{ filter: `url("#${id}")` }} />
      </span>
    </span>
  )
}

/** One name, from hairline to ultra-black, with its ghost. */
function Name({ text, trail }: { text: string; trail: Trail }) {
  const [hair, heavy] = splitName(text)
  return (
    <span data-slot="lettering" data-trail={trail} className="cc-name">
      <span className="cc-hair">
        {trail === "both" && <Ghost letters={text.charAt(0)} className="cc-ghost-lead" />}
        {hair}
      </span>
      <span className="cc-heavy">
        {heavy}
        <Ghost letters={heavy} />
      </span>
    </span>
  )
}

/** Wide lettering for names; anything that is not text passes through. */
function Lettering({ children, trail = "near" }: { children?: React.ReactNode; trail?: Trail }) {
  return textRuns(children).map((run, place) => {
    if (typeof run !== "string" || run.trim() === "") {
      return run
    }
    const name = run.trim()
    const [before, after] = run.split(name)
    return (
      <React.Fragment key={place}>
        {before}
        <Name text={name} trail={trail} />
        {after}
      </React.Fragment>
    )
  })
}

export { Lettering }
