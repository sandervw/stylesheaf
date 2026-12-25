"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { cn as classNames } from "@/lib/utils"
import { Coil } from "./clay"

/** A clay dish; checking it drops in a ball. */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={classNames(
        "peer ic-checkbox relative isolate inline-block h-11 w-15 shrink-0 cursor-pointer rounded-[24px] outline-none data-disabled:ic-dry",
        className
      )}
      {...props}
    >
      <Coil />
      <span aria-hidden className="ic-bowl">
        <span className="ic-dish" />
      </span>
      <CheckboxPrimitive.Indicator keepMounted data-slot="checkbox-indicator" className="ic-plop">
        <span aria-hidden className="ic-pellet">
          <span className="ic-ball ic-green" />
        </span>
      </CheckboxPrimitive.Indicator>
      <span aria-hidden className="ic-rim">
        <span className="ic-dish" />
      </span>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
