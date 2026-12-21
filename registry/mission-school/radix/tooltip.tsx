"use client"

import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** Shares open delays between tooltips. */
function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

/** A tooltip: a teal scrap beside its trigger. */
function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

/** The element the tooltip describes. */
function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

/** The tooltip's scrap; a `character` stands beside it. */
function TooltipContent({
  className,
  sideOffset = 8,
  children,
  character,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> & { character?: React.ReactNode }) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={classNames(
          "ms-scrap ms-paper-teal ms-tear-3 [--ms-depth:5px] relative z-50 inline-flex w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) items-center gap-1.5 px-3 py-2 font-ms-type text-sm font-bold text-ms-ink",
          className
        )}
        {...props}
      >
        {character && (
          <span data-slot="tooltip-character" className="pointer-events-none absolute right-full bottom-0 mr-1 w-16">
            {character}
          </span>
        )}
        {children}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider }
