import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** A larger inked field. `className` styles the frame. */
function Textarea({ className, placeholder = " ", ...props }: React.ComponentProps<"textarea">) {
  return (
    <span
      data-slot="textarea-frame"
      className={classNames(
        "pf-frame relative flex min-h-24 w-full pf-type text-[17px] normal-case tracking-normal has-[:focus-visible]:pf-aim has-[[aria-invalid=true]]:pf-mark-error has-[:focus:placeholder-shown:not([aria-invalid=true])]:pf-mark-caret has-disabled:pf-tint",
        className
      )}
    >
      <textarea data-slot="textarea" placeholder={placeholder} className="pf-resizer mr-1 mb-1 field-sizing-content w-full flex-1 resize-y bg-transparent px-4 py-3 outline-none placeholder:text-pf-grey disabled:cursor-not-allowed" {...props} />
    </span>
  )
}

export { Textarea }
