"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { cn as classNames } from "@/lib/utils"

/** An empty double square; checked, it lights in clear plastic. */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={classNames(
        "peer cc-square block size-9 shrink-0 cursor-pointer focus-visible:cc-ring data-disabled:cc-dim",
        className
      )}
      {...props}
    >
      <span aria-hidden className="cc-frames" />
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
