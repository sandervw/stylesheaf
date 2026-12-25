"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn as classNames } from "@/lib/utils"
import { Clay } from "./clay"
import { WoodLetters } from "./wood"

/** A hollow in clay; typed letters land as wooden blocks. */
function Input({ className, type = "text", ref: reference, ...props }: React.ComponentProps<"input">) {
  const field = React.useRef<HTMLInputElement>(null)
  React.useImperativeHandle(reference, () => field.current as HTMLInputElement)
  return (
    <span
      data-slot="input-frame"
      className={classNames("ic-field relative isolate flex h-17 w-full min-w-0 rounded-[32px] p-3 has-disabled:ic-dry", className)}
    >
      <Clay size="sm" />
      <span aria-hidden className="ic-hollow inset-x-3.5 inset-y-3" />
      <WoodLetters field={field} />
      <InputPrimitive ref={field} type={type} data-slot="input" className="ic-typed" {...props} />
    </span>
  )
}

export { Input }
