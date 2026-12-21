"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"

import { cn as classNames } from "@/lib/utils"

/** A paper square, ticked in red pencil when checked. */
function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={classNames(
        "peer ms-scrap ms-paper-page ms-tear-3 [--ms-depth:3px] ms-focus relative flex size-5 shrink-0 cursor-pointer items-center justify-center disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ms-mark-circle",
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
