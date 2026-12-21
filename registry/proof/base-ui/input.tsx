import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn as classNames } from "@/lib/utils"

/** An inked field to type in. `className` styles the frame. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <span
      data-slot="input-frame"
      className={classNames(
        "pf-frame relative flex h-11 w-full min-w-0 pf-type text-base has-[:focus-visible]:pf-focus-box has-[[aria-invalid=true]]:pf-mark-error has-disabled:opacity-45",
        className
      )}
    >
      <InputPrimitive
        type={type}
        data-slot="input"
        className="size-full min-w-0 bg-transparent px-4 py-1 outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:font-bold placeholder:text-pf-grey disabled:cursor-not-allowed"
        {...props}
      />
    </span>
  )
}

export { Input }
