import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { CursorRocket } from "./cursor-rocket"

/** A taller cream sheet; a rocket rides its typing cursor. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <span
      data-slot="textarea-frame"
      className={classNames(
        "group/field relative isolate flex min-h-40 w-full pt-5 pr-10 pb-10 pl-8 text-[35px] leading-tight focus-within:z-10 focus-within:gk-ring has-aria-invalid:[--gk-edge:var(--color-gk-coral)] has-aria-invalid:[--gk-edge-width:5px] has-disabled:gk-dim",
        className
      )}
    >
      <Cutout shape="sheet" className="text-gk-paper" />
      <span className="relative flex min-w-0 flex-1">
        <textarea data-slot="textarea" className="gk-well field-sizing-content w-full resize-none disabled:cursor-not-allowed" {...props} />
        <CursorRocket className="top-0 wrap-break-word whitespace-pre-wrap" />
      </span>
    </span>
  )
}

export { Textarea }
