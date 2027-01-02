import * as React from "react"

import { cn as classNames } from "@/lib/utils"

/** A white well with a thin navy edge. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={classNames(
        "wp-well h-9 w-full min-w-0 px-3.5 text-base file:mr-3 file:h-full file:border-0 file:bg-transparent disabled:wp-dim",
        className
      )}
      {...props}
    />
  )
}

export { Input }
