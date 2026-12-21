"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** An inked square, ticked in red pencil when checked. */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={classNames(
        "peer pf-frame relative flex size-5 shrink-0 cursor-pointer items-center justify-center focus-visible:pf-focus-box disabled:cursor-not-allowed disabled:opacity-45 aria-invalid:pf-mark-error",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center"
      >
        <span aria-hidden className="pf-mark-tick size-12 translate-x-[7px] -translate-y-[7px]" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
