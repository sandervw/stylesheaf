"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"

import { cn as classNames } from "@/lib/utils"

/** A select: a white well that opens a white list. */
const Select = SelectPrimitive.Root

/** A group of options. */
function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return <SelectPrimitive.Group data-slot="select-group" className={classNames("scroll-my-1 py-1", className)} {...props} />
}

/** The chosen option's label in the trigger. */
function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={classNames("flex flex-1 items-center text-left", className)}
      {...props}
    />
  )
}

/** The white well that opens the options, with a navy triangle. */
function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={classNames(
        "wp-well flex w-full min-w-56 cursor-pointer items-center justify-between gap-4 px-3.5 whitespace-nowrap select-none hover:bg-wp-paper aria-invalid:border-wp-hot data-disabled:wp-dim data-[size=default]:h-9 data-[size=default]:text-base data-[size=sm]:h-9 data-[size=sm]:text-base *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon render={<span aria-hidden className="wp-wedge size-4 shrink-0" />} />
    </SelectPrimitive.Trigger>
  )
}

/** The options, in a white list with a navy edge. */
function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<SelectPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger">) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={classNames(
            "relative max-h-(--available-height) min-w-(--anchor-width) overflow-x-hidden overflow-y-auto border-2 border-wp-navy bg-wp-white p-1 wp-text text-lg font-medium text-wp-navy shadow-[5px_5px_0_var(--color-wp-haze)] outline-none",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

/** A heading for a group of options. */
function SelectLabel({ className, ...props }: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={classNames("px-3 py-1 text-sm text-wp-navy/70", className)}
      {...props}
    />
  )
}

/** One option; the highlighted one is mint, the chosen one periwinkle. */
function SelectItem({ className, children, ...props }: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={classNames(
        "flex h-10 w-full cursor-pointer items-center gap-3 px-3 whitespace-nowrap outline-none select-none data-disabled:pointer-events-none data-disabled:wp-dim data-highlighted:bg-wp-mint data-selected:bg-wp-periwinkle data-selected:text-wp-white forced-colors:data-highlighted:underline",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex shrink-0 items-center whitespace-nowrap">{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

/** A thin line between groups. */
function SelectSeparator({ className, ...props }: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={classNames("pointer-events-none mx-2 my-1 border-t-2 border-wp-paper", className)}
      {...props}
    />
  )
}

/** Scrolls the options up. */
function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={classNames("top-0 z-10 flex w-full cursor-default items-center justify-center bg-wp-white py-1", className)}
      {...props}
    >
      <span aria-hidden className="wp-wedge size-3 rotate-180" />
    </SelectPrimitive.ScrollUpArrow>
  )
}

/** Scrolls the options down. */
function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={classNames("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-wp-white py-1", className)}
      {...props}
    >
      <span aria-hidden className="wp-wedge size-3" />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
