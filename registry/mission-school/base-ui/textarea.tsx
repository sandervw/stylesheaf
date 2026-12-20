import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** A larger slip of paper to write on. `className` styles the paper. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <span
      data-slot="textarea-paper"
      className={classNames(
        "ms-scrap ms-paper-page ms-tear-3 [--ms-depth:12px] [--ms-lift:2px] relative flex min-h-24 w-full font-ms-type text-base text-ms-ink has-[:focus-visible]:ms-mark-line has-[[aria-invalid=true]]:ms-mark-error has-disabled:opacity-50",
        className
      )}
    >
      <textarea data-slot="textarea" className="field-sizing-content w-full flex-1 resize-y bg-transparent px-4 py-3 outline-none placeholder:text-ms-soft disabled:cursor-not-allowed" {...props} />
    </span>
  )
}

export { Textarea }
