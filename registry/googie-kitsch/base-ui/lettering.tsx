import * as React from "react"

import { Swoosh } from "./emblem"

/** The fewest letters the block hand paints before the brush starts. */
const FEWEST_BLOCK_LETTERS = 3

type Hand = "both" | "block" | "brush"

/** Joins neighbouring text, so each run is painted as one name. */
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
  return textRuns(children).map((run, place) => {
    if (typeof run !== "string" || run.trim() === "") {
      return run
    }
    const name = run.trim()
    const [before, after] = run.split(name)
    return (
      <React.Fragment key={place}>
        {before}
        <Name text={name} hand={hand} underlined={underlined} />
        {after}
      </React.Fragment>
    )
  })
}

export { Lettering }
