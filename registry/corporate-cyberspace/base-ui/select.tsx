"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"

import { cn as classNames } from "@/lib/utils"

/** A select: a violet bar that opens into a stack. */
const Select = SelectPrimitive.Root

/** A group of options. */
function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={classNames("scroll-my-1 py-1", className)}
      {...props}
    />
  )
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

/** The violet bar that opens the options. */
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
        "cc-bar flex w-fit min-w-56 cursor-pointer items-center justify-between gap-4 px-5 cc-label whitespace-nowrap select-none focus-visible:cc-ring aria-invalid:[--cc-bar-edge:#ff7a30] data-disabled:cc-dim data-placeholder:text-cc-soft data-popup-open:*:invisible data-[size=default]:h-12 data-[size=default]:text-xl data-[size=sm]:h-9 data-[size=sm]:text-base *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={<span aria-hidden className="cc-wedge size-4 shrink-0" />}
      />
    </SelectPrimitive.Trigger>
  )
}

/** The options, stacked over the trigger; each shows once. */
function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 6,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: SelectPrimitive.Popup.Props &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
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
            "relative max-h-(--available-height) min-w-(--anchor-width) overflow-x-hidden overflow-y-auto rounded-md bg-cc-ground cc-label text-xl text-cc-white outline-none",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="grid gap-1">{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

/** A heading for a group of options. */
function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={classNames("px-5 py-1 text-base text-cc-soft", className)}
      {...props}
    />
  )
}

/** One option; the chosen one glows magenta. */
function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={classNames(
        "cc-bar relative flex w-full cursor-pointer items-center px-5 whitespace-nowrap outline-none select-none h-12 data-selected:cc-glow data-disabled:pointer-events-none data-disabled:cc-dim data-highlighted:[--cc-bar-edge:var(--color-cc-white)] forced-colors:data-highlighted:underline [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 items-center whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

/** A thin line between groups. */
function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={classNames("pointer-events-none mx-3 my-1 border-t border-cc-soft", className)}
      {...props}
    />
  )
}

/** Scrolls the options up. */
function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={classNames(
        "top-0 z-10 flex w-full cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <span aria-hidden className="cc-wedge size-3.5 rotate-180" />
    </SelectPrimitive.ScrollUpArrow>
  )
}

/** Scrolls the options down. */
function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={classNames(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <span aria-hidden className="cc-wedge size-3.5" />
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
