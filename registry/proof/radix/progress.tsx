"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A bar of solid ink; moving dots when `value` is null. */
function Progress({
  className,
  value = null,
  max = 100,
  style: ownStyle,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const track = classNames(
    "pf-frame relative block h-5 w-full",
    value === null ? "pf-busy" : "pf-progress",
    className
  )
  const style = { "--pf-fill": (value ?? 0) / max, ...ownStyle } as React.CSSProperties
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      max={max}
      className={track}
      style={style}
      {...props}
    />
  )
}

export { Progress }
