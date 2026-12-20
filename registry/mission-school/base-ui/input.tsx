import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn as classNames } from "@/lib/utils"

/** A slip of paper to type on; errors get a double underline. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={classNames(
        "ms-flat ms-paper-page h-10 w-full min-w-0 px-3 py-1 font-ms-type text-base text-ms-ink outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:font-bold placeholder:text-ms-soft focus-visible:ms-mark-line focus-visible:[--ms-paper:white] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ms-mark-error md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
