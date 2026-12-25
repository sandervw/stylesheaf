"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn as classNames } from "@/lib/utils"
import { ClayFlag } from "./clay"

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

/** A tooltip: a clay flag stuck in its trigger. */
function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

/** The element the tooltip describes. */
function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

/** The tooltip's flag. */
function TooltipContent({
  className,
  side = "top",
  sideOffset = 0,
  align = side === "left" || side === "right" ? "center" : "start",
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
            "ic-tooltip ic-ink relative z-50 w-fit max-w-xs text-lg leading-tight transition-opacity duration-100 data-ending-style:opacity-0",
            className
          )}
          {...props}
        >
          <ClayFlag>{children}</ClayFlag>
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
