import * as React from "react"

import { Swoosh } from "./emblem"


/** The fewest letters the block hand paints before the brush starts. */
const FEWEST_BLOCK_LETTERS = 3

type Hand = "both" | "block" | "brush"

/** Splits a name into its block words and its brushed words. */
function splitName(words: readonly string[]): [block: readonly string[], brush: readonly string[]] {
  const lengths = words.map((_, place) => words.slice(0, place + 1).join("").length)
  const last = lengths.findIndex((length) => length >= FEWEST_BLOCK_LETTERS)
  const cut = last === -1 ? words.length : last + 1
  return [words.slice(0, cut), words.slice(cut)]
}

/** One word in fat cut letters that bounce off the line. */
function BlockWord({ word }: { word: string }) {
  return (
    <span className="gk-block">
      {[...word].map((letter, place) => (
        <span key={place}>{letter}</span>
      ))}
    </span>
  )
}

/** A painted name: block letters first, then a fast brush. */
function Name({ text, hand, underlined }: { text: string; hand: Hand; underlined: boolean }) {
  const words = text.trim().split(/\s+/)
  const [block, brush] = { both: splitName(words), block: [words, []], brush: [[], words] }[hand]
  return (
    <span data-slot="lettering" className="gk-name">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="contents">
        {block.map((word, place) => (
          <BlockWord key={place} word={word} />
        ))}
        {brush.length > 0 && (
          <span className="gk-brush">
            {brush.join(" ")}
            {underlined && <Swoosh className="absolute inset-x-[4%] -bottom-[0.14em] h-[0.16em] w-[96%]" />}
          </span>
        )}
      </span>
    </span>
  )
}

/** Sign lettering for names; anything that is not text passes through. */
function Lettering({ children, hand = "both", underlined = false }: { children?: React.ReactNode; hand?: Hand; underlined?: boolean }) {
  return React.Children.map(children, (child) => {
    const isText = typeof child === "string" || typeof child === "number"
    return isText && String(child).trim() !== "" ? <Name text={String(child)} hand={hand} underlined={underlined} /> : child
  })
}

export { Lettering }
