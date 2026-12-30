"use client"

import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import { Rocket } from "./emblem"

type Field = HTMLInputElement | HTMLTextAreaElement

/** Field types that show a typing cursor. */
const TYPED_TYPES = ["text", "search", "email", "url", "tel", "password", "number", "textarea"]
/** Events that can move the typing cursor. */
const CURSOR_MOVES = ["focus", "input", "keydown", "scroll"]

/** The rocket's recoil, back along its flight and home. */
const KICK = [{ transform: "none" }, { transform: "translate(-13px, 4px)", offset: 0.3 }, { transform: "translate(3px, -1px)", offset: 0.75 }, { transform: "none" }]
const KICK_MILLISECONDS = 140

/** Kicks the rocket back, unless the reader wants less motion. */
function kick(rocket: Element | null | undefined) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
  rocket?.animate(KICK, { duration: KICK_MILLISECONDS, easing: "ease-out" })
}

/** A field's text on each side of its typing cursor. */
function splitAtCursor(field: Field): [string, string] {
  // Firefox masks passwords with a wider dot.
  const dot = CSS.supports("-moz-appearance", "none") ? "●" : "•"
  const text = field.type === "password" ? dot.repeat(field.value.length) : field.value
  const cursor = field.selectionDirection === "backward" ? field.selectionStart : field.selectionEnd
  // Email and number fields never say where the cursor is.
  const place = cursor ?? text.length
  return [text.slice(0, place), text.slice(place)]
}

/** Rides a rocket's nose on the typing cursor beside it. */
function CursorRocket({ className }: { className?: string }) {
  const copy = React.useRef<HTMLSpanElement>(null)
  const [before, setBefore] = React.useState("")
  const [wordEnd, setWordEnd] = React.useState("")
  const [scrolled, setScrolled] = React.useState("0px 0px")
  const [typed, setTyped] = React.useState(true)

  const read = React.useCallback(() => {
    const field = copy.current?.parentElement?.querySelector<Field>("input, textarea")
    if (!field) return
    const [start, end] = splitAtCursor(field)
    setBefore(start)
    // The rest of the word decides where a line wraps.
    setWordEnd(field.type === "textarea" ? end.split(/\s/, 1)[0] : "")
    setScrolled(`${-field.scrollLeft}px ${-field.scrollTop}px`)
    setTyped(TYPED_TYPES.includes(field.type))
  }, [])

  // A new render can change the field without an event.
  React.useEffect(() => {
    requestAnimationFrame(read)
  })

  React.useEffect(() => {
    const field = copy.current?.parentElement?.querySelector<Field>("input, textarea")
    if (!field) return
    const readNextFrame = () => requestAnimationFrame(read)
    for (const move of CURSOR_MOVES) field.addEventListener(move, readNextFrame)
    const kickRocket = () => kick(copy.current?.querySelector("svg"))
    field.addEventListener("input", kickRocket)
    document.addEventListener("selectionchange", readNextFrame)
    return () => {
      for (const move of CURSOR_MOVES) field.removeEventListener(move, readNextFrame)
      field.removeEventListener("input", kickRocket)
      document.removeEventListener("selectionchange", readNextFrame)
    }
  }, [read])

  return (
    <span ref={copy} aria-hidden className={classNames("gk-well pointer-events-none invisible absolute left-0 w-full", className)} style={{ translate: scrolled }}>
      {before}
      <span className="relative">
        {typed && (
          <Rocket className="gk-rocket visible absolute top-[86%] left-0 hidden w-21 max-w-none origin-[95.4%_23.6%] -translate-x-[95.4%] -translate-y-[23.6%] -rotate-16 group-focus-within/field:block" />
        )}
      </span>
      {/* Holds the last line open after a line break. */}
      {wordEnd}{"\u200b"}
    </span>
  )
}

export { CursorRocket }
