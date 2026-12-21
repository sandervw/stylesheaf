"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn as classNames } from "@/lib/utils"

/** A bar of solid ink; moving dots when `value` is null. */
function Progress({
  className,
  value = null,
  min = 0,
  max = 100,
  ...props
}: Partial<ProgressPrimitive.Root.Props> & { className?: string }) {
  const track = classNames(
    "pf-frame relative block h-5 w-full",
    value === null ? "pf-busy" : "pf-progress",
    className
  )
  const style = { "--pf-fill": ((value ?? min) - min) / (max - min) } as React.CSSProperties
  return (
    <ProgressPrimitive.Root data-slot="progress" value={value} min={min} max={max} className="w-full" {...props}>
      <ProgressPrimitive.Track data-slot="progress-track" className={track} style={style} />
    </ProgressPrimitive.Root>
  )
}

export { Progress }
