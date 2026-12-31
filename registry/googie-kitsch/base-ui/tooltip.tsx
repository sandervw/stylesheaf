"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn as classNames } from "@/lib/utils"
import { Arrow } from "./emblem"

/** Shares open delays between tooltips. */
function TooltipProvider({
  delay = 0,
  ...props
}: TooltipPrimitive.Provider.Props) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delay={delay}
      {...props}
    />
  )
}

/** A tooltip: a long pointed tag beside its trigger. */
function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

/** The element the tooltip describes. */
function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

/** The tooltip's note. */
function TooltipContent({
  className,
  side = "top",
  sideOffset = 22,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<
    TooltipPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-50"
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={classNames(
            "gk-swing relative z-50 w-fit max-w-xs origin-(--transform-origin) gk-text text-lg",
            className
          )}
          {...props}
        >
          <span className="gk-tag inline-flex items-center gap-1.5 px-14 py-7">{children}</span>
          <TooltipPrimitive.Arrow className="h-8 w-6 data-[side=bottom]:-top-6 data-[side=bottom]:rotate-180 data-[side=left]:-right-6 data-[side=left]:-rotate-90 data-[side=right]:-left-6 data-[side=right]:rotate-90 data-[side=top]:-bottom-6">
            <Arrow />
          </TooltipPrimitive.Arrow>
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
