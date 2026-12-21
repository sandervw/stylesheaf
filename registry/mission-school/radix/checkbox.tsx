"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A paper square, ticked in red pencil when checked. */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={classNames(
        "peer ms-scrap ms-paper-page ms-tear-3 [--ms-depth:3px] ms-focus relative flex size-5 shrink-0 cursor-pointer items-center justify-center disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:rounded-md aria-invalid:shadow-[0_2px_4px_rgb(38_20_0/0.6)] aria-invalid:ms-mark-circle",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center"
      >
        <span aria-hidden className="ms-mark-tick size-9 translate-x-[6px] -translate-y-[7px]" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
