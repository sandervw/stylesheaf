import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** A larger inked field. `className` styles the frame. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <span
      data-slot="textarea-frame"
      className={classNames(
        "pf-frame relative flex min-h-24 w-full pf-type text-base has-[:focus-visible]:pf-focus-box has-[[aria-invalid=true]]:pf-mark-error has-disabled:opacity-45",
        className
      )}
    >
      <textarea data-slot="textarea" className="field-sizing-content w-full flex-1 resize-y bg-transparent px-4 py-3 outline-none placeholder:text-pf-grey disabled:cursor-not-allowed" {...props} />
    </span>
  )
}

export { Textarea }
