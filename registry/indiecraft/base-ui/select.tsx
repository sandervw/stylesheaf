"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"

import { cn as classNames } from "@/lib/utils"
import { Clay, KeptPrint } from "./clay"

/** A select: a yellow lump that drops white ones. */
const Select = SelectPrimitive.Root

/** A group of options. */
function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={classNames("grid scroll-my-1 gap-1 py-1", className)}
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

/** The yellow lump that opens the options. */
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
        "ic-ink ic-press relative isolate flex w-fit min-w-44 cursor-pointer items-center justify-between gap-4 px-7 whitespace-nowrap outline-none select-none data-disabled:ic-dry data-[size=default]:h-14 data-[size=default]:rounded-[28px] data-[size=default]:text-2xl data-[size=sm]:h-11 data-[size=sm]:rounded-[22px] data-[size=sm]:text-lg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <Clay tone="yellow" size="sm" />
      {children}
      <SelectPrimitive.Icon
        render={<span aria-hidden className="ic-wedge size-4 shrink-0" />}
      />
    </SelectPrimitive.Trigger>
  )
}

/** The options, tumbling out below the trigger. */
function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = false,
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
            "ic-options ic-ink relative max-h-(--available-height) min-w-(--anchor-width) overflow-x-clip overflow-y-auto text-xl outline-none transition-opacity duration-100 data-ending-style:opacity-0",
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
      className={classNames("px-5 pt-1 text-base", className)}
      {...props}
    />
  )
}

/** One option; the chosen one keeps its thumbprint. */
function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={classNames(
        "ic-option relative isolate flex h-12 w-full cursor-pointer items-center rounded-[24px] pr-14 pl-6 whitespace-nowrap outline-none select-none data-disabled:ic-dry [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <Clay size="sm">
        <SelectPrimitive.ItemIndicator>
          <KeptPrint />
        </SelectPrimitive.ItemIndicator>
      </Clay>
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 items-center gap-2">{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

/** A thin coil between groups. */
function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={classNames("pointer-events-none mx-4 my-1 h-1.5 rounded-full bg-ic-black", className)}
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
      <span aria-hidden className="ic-wedge size-3.5 rotate-180" />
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
      <span aria-hidden className="ic-wedge size-3.5" />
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
