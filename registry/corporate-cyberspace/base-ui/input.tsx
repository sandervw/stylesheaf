import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn as classNames } from "@/lib/utils"

/** A pale well in a notched plate. `className` styles the plate. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <span
      data-slot="input-frame"
      className={classNames(
        "cc-field flex h-17 w-full min-w-0 px-3.5 pt-3.5 pb-4 text-lg normal-case tracking-normal has-disabled:cc-dim",
        className
      )}
    >
      <InputPrimitive
        type={type}
        data-slot="input"
        className="cc-well size-full min-w-0 px-4 file:mr-3 file:h-full file:border-0 file:bg-transparent disabled:cursor-not-allowed"
        {...props}
      />
      <span aria-hidden className="cc-frames" />
    </span>
  )
}

export { Input }
