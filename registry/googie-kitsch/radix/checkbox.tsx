"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** Two balls circling whatever is checked. */
function Orbits() {
  return (
    <svg aria-hidden viewBox="-50 -50 100 100" className="gk-orbits absolute inset-0 hidden size-full group-aria-checked/check:block">
      <g className="fill-none stroke-gk-edge" strokeWidth="4">
        <ellipse rx="44" ry="21" transform="rotate(35)" />
        <ellipse rx="44" ry="21" transform="rotate(-50)" />
      </g>
      <circle r="26" strokeWidth="3" className="fill-gk-coral stroke-gk-edge forced-colors:fill-[Highlight]" />
      <g className="fill-gk-mustard">
        <circle cx="18" cy="-36" r="9" />
        <circle cx="-33" cy="24" r="9" />
        <circle cx="34" cy="28" r="9" />
      </g>
    </svg>
  )
}

/** A plain disc on olive; checked, an atom on turquoise. */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={classNames(
        "peer group/check relative block size-12 shrink-0 cursor-pointer border-[2.5px] border-gk-edge bg-gk-olive hover:border-gk-gold focus-visible:gk-box-ring aria-checked:bg-gk-turquoise aria-invalid:border-gk-coral disabled:gk-dim",
        className
      )}
      {...props}
    >
      <span aria-hidden className="absolute inset-[17%] rounded-full bg-gk-paper group-aria-checked/check:hidden group-aria-[checked=mixed]/check:inset-x-[12%] group-aria-[checked=mixed]/check:inset-y-[38%] forced-colors:border" />
      <Orbits />
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
