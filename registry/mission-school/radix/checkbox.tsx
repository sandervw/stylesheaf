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
        "peer ms-scrap ms-paper-page ms-tear-3 ms-focus relative flex size-5 shrink-0 cursor-pointer items-center justify-center [--ms-edge:inset_0_0_0_1.5px_rgb(30_26_22/0.6)] [--ms-shadow:0_1px_3px_rgb(0_0_0/0.4)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ms-mark-circle",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-ms-mark"
      >
        <span aria-hidden className="ms-icon-tick size-6 -translate-y-1 translate-x-0.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
