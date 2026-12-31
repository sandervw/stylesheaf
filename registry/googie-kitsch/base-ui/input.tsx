import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { CursorRocket } from "./cursor-rocket"

/** A cream strip; a rocket rides its typing cursor. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <span
      data-slot="input-frame"
      className={classNames(
        "group/field relative isolate flex h-20 w-full min-w-0 pr-9 pl-8 text-[36px] focus-within:z-10 focus-within:gk-ring has-aria-invalid:[--gk-edge:var(--color-gk-coral)] has-aria-invalid:[--gk-edge-width:5px] has-disabled:gk-dim",
        className
      )}
    >
      <Cutout shape="flag" className="text-gk-paper" />
      <span className="relative flex min-w-0 flex-1 items-center">
        <InputPrimitive
          type={type}
          data-slot="input"
          className="gk-well size-full min-w-0 file:mr-3 file:h-full file:border-0 file:bg-transparent disabled:cursor-not-allowed"
          {...props}
        />
        <CursorRocket className="whitespace-pre" />
      </span>
    </span>
  )
}

export { Input }
