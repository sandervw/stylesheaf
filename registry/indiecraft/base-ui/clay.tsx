"use client"

import * as React from "react"

import { cn as classNames } from "@/lib/utils"

type Tone = "white" | "green" | "yellow" | "red" | "black"
type Size = "sm" | "md" | "lg"

interface Print {
  id: number
  left: number
  top: number
  /** The thumb's width in pixels. */
  thumb: number
  /** The thumb's angle in degrees. */
  turn: number
}

const TONES: Record<Tone, string> = {
  white: "ic-white",
  green: "ic-green",
  yellow: "ic-yellow",
  red: "ic-red",
  black: "ic-black",
}
const REACHES: Record<Size, string> = {
  sm: "ic-reach-sm",
  md: "ic-reach-md",
  lg: "ic-reach-lg",
}
const SKINS: Record<Size, string> = {
  sm: "ic-skin-sm",
  md: "ic-skin-md",
  lg: "ic-skin-lg",
}
/** The widest thumb, and its share of a thin piece. */
const THUMB = 58
const THUMB_SHARE = 0.72

/** Where a thumb lands on a piece, kept off its edges. */
function printAt(event: PointerEvent, host: HTMLElement): Print {
  const box = host.getBoundingClientRect()
  const thumb = Math.min(THUMB, host.offsetHeight * THUMB_SHARE)
  const keepOn = (place: number, length: number, margin: number) =>
    Math.max(margin, Math.min(length - margin, place * length))
  return {
    id: event.timeStamp,
    left: keepOn((event.clientX - box.left) / box.width, host.offsetWidth, thumb * 0.4),
    top: keepOn((event.clientY - box.top) / box.height, host.offsetHeight, host.offsetHeight * 0.3),
    thumb,
    turn: Math.round(Math.random() * 70 - 30),
  }
}

/** A print's place as CSS. */
function printStyle({ left, top, thumb, turn }: Print) {
  return { left, top, "--ic-thumb": `${thumb}px`, "--ic-turn": `${turn}deg` } as React.CSSProperties
}

/** A rolled black coil, shown while its parent has keyboard focus. */
function Coil({ className }: { className?: string }) {
  return <span aria-hidden data-slot="coil" className={classNames("ic-coil", className)} />
}

/** A lump of clay behind its parent's words; it takes thumbprints. */
function Clay({
  className,
  tone = "white",
  size = "md",
  children,
}: {
  className?: string
  tone?: Tone
  size?: Size
  /** Pieces between the clay and its thumbprints. */
  children?: React.ReactNode
}) {
  const lump = React.useRef<HTMLSpanElement>(null)
  const [hovering, setHovering] = React.useState<Print | null>(null)
  const [pressed, setPressed] = React.useState<Print[]>([])

  React.useEffect(() => {
    const host = lump.current?.parentElement
    if (!host) return
    const hover = (event: PointerEvent) => setHovering(printAt(event, host))
    const press = (event: PointerEvent) => {
      const nearest = (event.target as Element).closest(":has(> [data-slot=clay])")
      if (nearest === host) setPressed((prints) => [...prints, printAt(event, host)])
    }
    host.addEventListener("pointerenter", hover)
    host.addEventListener("pointerdown", press)
    return () => {
      host.removeEventListener("pointerenter", hover)
      host.removeEventListener("pointerdown", press)
    }
  }, [])

  const heal = (id: number) => setPressed((prints) => prints.filter((print) => print.id !== id))
  return (
    <>
      <span ref={lump} aria-hidden data-slot="clay" className={classNames("ic-lump", TONES[tone], REACHES[size], className)}>
        <span className={classNames("ic-skin", SKINS[size])} />
        {children}
        <span className="ic-marks">
          {hovering && <span className="ic-print ic-print-faint" style={printStyle(hovering)} />}
          {pressed.map((print) => (
            <span key={print.id} className="ic-print ic-print-healing" style={printStyle(print)} onAnimationEnd={() => heal(print.id)} />
          ))}
        </span>
      </span>
      <Coil />
    </>
  )
}

/** Half of the green ring that a chosen block stands in. */
function Seat({ half }: { half: "back" | "front" }) {
  return (
    <span aria-hidden className={classNames("ic-seat ic-green", half === "back" ? "ic-seat-back" : "ic-seat-front")}>
      <span className="ic-skin ic-skin-sm" />
    </span>
  )
}

/** The thumbprint a chosen option keeps. */
function KeptPrint({ className }: { className?: string }) {
  return <span aria-hidden className={classNames("ic-print ic-print-kept", className)} />
}

/** Two lumps of yellow clay, pinched on while their slab is open. */
function FreshClay({ edge }: { edge: "top" | "bottom" }) {
  return (
    <span className="ic-fresh" data-edge={edge}>
      <span className="ic-pinch ic-pinch-left ic-yellow">
        <span className="ic-skin ic-skin-sm" />
      </span>
      <span className="ic-pinch ic-pinch-right ic-yellow">
        <span className="ic-skin ic-skin-sm" />
      </span>
    </span>
  )
}

/** A yellow pennant on a stick, stuck in a dab of clay. */
function ClayFlag({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <span className="ic-mast">
        <span aria-hidden className="ic-stick" />
        <span className="ic-pennant ic-yellow">
          <span aria-hidden className="ic-skin ic-skin-sm ic-cloth" />
          {children}
        </span>
      </span>
      <span aria-hidden className="ic-dab ic-yellow">
        <span className="ic-skin ic-skin-sm rounded-full" />
      </span>
    </>
  )
}

export { Clay, ClayFlag, Coil, FreshClay, KeptPrint, Seat }
