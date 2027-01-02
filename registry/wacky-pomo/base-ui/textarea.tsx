import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** A taller white well with a thin navy edge. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={classNames(
        "wp-well field-sizing-content min-h-15 w-full resize-y px-3.5 py-2 text-base leading-snug disabled:wp-dim",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
