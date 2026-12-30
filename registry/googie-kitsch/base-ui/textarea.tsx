import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { Rocket, Swoosh } from "./emblem"

/** A taller cream sheet; a rocket parks on it in use. */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <span
      data-slot="textarea-frame"
      className={classNames(
        "group/field relative isolate flex min-h-40 w-full pt-5 pr-10 pb-10 pl-8 text-[35px] leading-tight focus-within:gk-ring has-aria-invalid:[--gk-edge:var(--color-gk-coral)] has-aria-invalid:[--gk-edge-width:5px] has-disabled:gk-dim",
        className
      )}
    >
      <Cutout shape="sheet" className="text-gk-paper" />
      <Swoosh className="absolute bottom-6 left-[12%] -z-1 h-3 w-[62%] text-gk-coral" />
      <textarea data-slot="textarea" className="gk-well field-sizing-content w-full flex-1 resize-none disabled:cursor-not-allowed" {...props} />
      <Rocket className="absolute right-10 bottom-6 hidden w-16 group-focus-within/field:block" />
    </span>
  )
}

export { Textarea }
