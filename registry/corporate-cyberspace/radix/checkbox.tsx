"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** An empty double square; checked, it lights in clear plastic. */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={classNames(
        "peer cc-square block size-9 shrink-0 cursor-pointer focus-visible:cc-ring disabled:cc-dim",
        className
      )}
      {...props}
    >
      <span aria-hidden className="cc-frames" />
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
