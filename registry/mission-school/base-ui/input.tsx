import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn as classNames } from "@/lib/utils"

/** A paper slip to type on. `className` styles the paper. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <span
      data-slot="input-paper"
      className={classNames(
        "ms-scrap ms-paper-page [--ms-depth:11px] [--ms-lift:2px] relative flex h-11 w-full min-w-0 font-ms-type text-base text-ms-ink has-[:focus-visible]:ms-mark-line has-[[aria-invalid=true]]:ms-mark-error has-disabled:opacity-50",
        className
      )}
    >
      <InputPrimitive
        type={type}
        data-slot="input"
        className="size-full min-w-0 bg-transparent px-4 py-1 outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:font-bold placeholder:text-ms-soft disabled:cursor-not-allowed"
        {...props}
      />
    </span>
  )
}

export { Input }
