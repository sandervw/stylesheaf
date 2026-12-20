import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** A larger slip of paper to write on. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={classNames(
        "ms-flat ms-paper-page ms-tear-3 flex field-sizing-content min-h-24 w-full px-3 py-2.5 font-ms-type text-base text-ms-ink outline-none placeholder:text-ms-soft focus-visible:ms-mark-line focus-visible:[--ms-paper:white] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ms-mark-error md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
