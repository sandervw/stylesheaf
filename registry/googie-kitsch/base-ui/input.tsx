import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { Rocket, Swoosh } from "./emblem"

/** A cream strip; a rocket parks on it in use. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <span
      data-slot="input-frame"
      className={classNames(
        "group/field relative isolate flex h-20 w-full min-w-0 items-center gap-2 pr-9 pl-8 text-[36px] focus-within:gk-ring has-aria-invalid:[--gk-edge:var(--color-gk-coral)] has-aria-invalid:[--gk-edge-width:5px] has-disabled:gk-dim",
        className
      )}
    >
      <Cutout shape="flag" className="text-gk-paper" />
      <Swoosh className="absolute bottom-[14%] left-[22%] -z-1 h-2 w-[48%] text-gk-coral" />
      <InputPrimitive
        type={type}
        data-slot="input"
        className="gk-well h-full min-w-0 flex-1 file:mr-3 file:h-full file:border-0 file:bg-transparent disabled:cursor-not-allowed"
        {...props}
      />
      <Rocket className="hidden w-26 group-focus-within/field:block" />
    </span>
  )
}

export { Input }
