import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** A taller well in a notched plate. `className` styles the plate. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <span
      data-slot="textarea-frame"
      className={classNames(
        "cc-field flex min-h-34 w-full px-3.5 pt-3.5 pb-4 text-lg normal-case tracking-normal has-disabled:cc-dim",
        className
      )}
    >
      <textarea data-slot="textarea" className="cc-well field-sizing-content w-full flex-1 resize-y px-4 py-3 disabled:cursor-not-allowed" {...props} />
      <span aria-hidden className="cc-frames" />
    </span>
  )
}

export { Textarea }
