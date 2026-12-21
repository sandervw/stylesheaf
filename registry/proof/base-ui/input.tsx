import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn as classNames } from "@/lib/utils"

/** An inked field to type in. `className` styles the frame. */
function Input({ className, type, placeholder = " ", ...props }: React.ComponentProps<"input">) {
  return (
    <span
      data-slot="input-frame"
      className={classNames(
        "pf-frame relative flex h-11 w-full min-w-0 pf-type text-[17px] normal-case tracking-normal has-[:focus-visible]:pf-aim has-[[aria-invalid=true]]:pf-mark-error has-[:focus:placeholder-shown:not([aria-invalid=true])]:pf-mark-caret has-disabled:pf-tint",
        className
      )}
    >
      <InputPrimitive
        type={type}
        placeholder={placeholder}
        data-slot="input"
        className="size-full min-w-0 bg-transparent px-4 py-1 outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:font-bold placeholder:text-pf-grey disabled:cursor-not-allowed"
        {...props}
      />
    </span>
  )
}

export { Input }
