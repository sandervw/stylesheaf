"use client"

import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** Field types that hold plain text. */
const LETTERED_TYPES = ["text", "search", "email", "url", "tel", "password"]
/** Letters as wide as the typewriter font's; others stay plain. */
const EVEN_LETTERS = /^[ -~\u00a0-\u017f]*$/

/** A wooden toy block, holding a letter or a label. */
function WoodBlock({ className, style, children }: React.ComponentProps<"span">) {
  return (
    <span data-slot="wood-block" className={classNames("ic-block", className)} style={style}>
      <span className="ic-wood">{children}</span>
    </span>
  )
}

/** What to spell out in blocks, or nothing for plain text. */
function lettersOf(input: HTMLInputElement): string {
  if (!LETTERED_TYPES.includes(input.type) || !EVEN_LETTERS.test(input.value)) return ""
  return input.type === "password" ? "•".repeat(input.value.length) : input.value
}

/** Calls back when code sets a field's value, which fires no event. */
function watchValue(input: HTMLInputElement, onSet: () => void): () => void {
  const own = Object.getOwnPropertyDescriptor(input, "value")
  const value = own ?? Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")
  if (!value) return () => {}
  Object.defineProperty(input, "value", {
    configurable: true,
    enumerable: value.enumerable,
    get: () => value.get?.call(input),
    set: (text) => {
      value.set?.call(input, text)
      onSet()
    },
  })
  return () => {
    if (own) Object.defineProperty(input, "value", own)
    else Reflect.deleteProperty(input, "value")
  }
}

/** Spells a field's text in wooden blocks, over its own hidden letters. */
function WoodLetters({ field }: { field: React.RefObject<HTMLInputElement | null> }) {
  const [letters, setLetters] = React.useState("")
  const [scrolled, setScrolled] = React.useState(0)
  const [start, setStart] = React.useState(0)
  const [end, setEnd] = React.useState(0)

  const read = React.useCallback(() => {
    const input = field.current
    if (!input) return
    const spelled = lettersOf(input)
    input.toggleAttribute("data-lettered", spelled !== "")
    setLetters(spelled)
    setScrolled(input.scrollLeft)
    // Email fields never say what is selected.
    setStart(input.selectionStart ?? 0)
    setEnd(input.selectionEnd ?? 0)
  }, [field])

  // A new render can change the field without an event.
  React.useEffect(() => {
    requestAnimationFrame(read)
  })

  React.useEffect(() => {
    const input = field.current
    if (!input) return
    const readNextFrame = () => requestAnimationFrame(read)
    const changes = ["input", "change", "scroll", "keydown", "blur"]
    for (const change of changes) input.addEventListener(change, readNextFrame)
    input.form?.addEventListener("reset", readNextFrame)
    document.addEventListener("selectionchange", readNextFrame)
    const stopWatching = watchValue(input, readNextFrame)
    return () => {
      for (const change of changes) input.removeEventListener(change, readNextFrame)
      input.form?.removeEventListener("reset", readNextFrame)
      document.removeEventListener("selectionchange", readNextFrame)
      stopWatching()
    }
  }, [field, read])

  return (
    <span aria-hidden className="ic-letters">
      <span className="ic-letter-row" style={{ translate: `${-scrolled}px 0` }}>
        {Array.from(letters, (letter, place) =>
          letter === " " ? (
            <span key={place} className="ic-letter" />
          ) : (
            <WoodBlock
              key={`${place}${letter}`}
              className={classNames("ic-letter", place >= start && place < end && "ic-stained")}
              style={{ "--ic-grain-x": `${place * -37}px`, "--ic-grain-y": `${place * -23}px` } as React.CSSProperties}
            >
              {letter}
            </WoodBlock>
          )
        )}
      </span>
    </span>
  )
}

export { WoodBlock, WoodLetters }
