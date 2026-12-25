import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import { Clay } from "./clay"

/** A larger hollow in clay, for typewritten notes. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <span
      data-slot="textarea-frame"
      className={classNames("ic-field relative isolate flex min-h-32 w-full rounded-[36px] p-4 has-disabled:ic-dry", className)}
    >
      <Clay size="md" />
      <span aria-hidden className="ic-hollow inset-4" />
      <textarea
        data-slot="textarea"
        className="ic-stamp m-1.5 field-sizing-content w-full flex-1 resize-none bg-transparent px-4 py-2 text-xl leading-snug outline-none placeholder:text-ic-stamp disabled:cursor-not-allowed"
        {...props}
      />
    </span>
  )
}

export { Textarea }
