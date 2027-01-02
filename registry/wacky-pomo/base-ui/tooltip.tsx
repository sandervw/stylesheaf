"use client"

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"

import { cn as classNames } from "@/lib/utils"

/** Shares open delays between tooltips. */
function TooltipProvider({ delay = 0, ...props }: TooltipPrimitive.Provider.Props) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delay={delay} {...props} />
}

/** A tooltip: a navy speech bubble beside its trigger. */
function Tooltip({ ...props }: TooltipPrimitive.Root.Props) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

/** The element the tooltip describes. */
function TooltipTrigger({ ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

/** The tooltip's bubble. */
function TooltipContent({
  className,
  side = "top",
  sideOffset = 12,
  align = "center",
  alignOffset = 0,
  children,
  ...props
}: TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset} className="isolate z-50">
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={classNames(
            "relative z-50 w-fit max-w-xs origin-(--transform-origin) rounded-[3px] bg-wp-night px-3.5 py-2 wp-text text-base font-medium text-wp-white forced-colors:border",
            className
          )}
          {...props}
        >
          {children}
          <TooltipPrimitive.Arrow className="size-3 data-[side=bottom]:-top-2.5 data-[side=bottom]:rotate-180 data-[side=left]:-right-2.5 data-[side=left]:-rotate-90 data-[side=right]:-left-2.5 data-[side=right]:rotate-90 data-[side=top]:-bottom-2.5">
            <span className="block size-full bg-wp-night [clip-path:polygon(0_0,100%_0,20%_100%)]" />
          </TooltipPrimitive.Arrow>
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
