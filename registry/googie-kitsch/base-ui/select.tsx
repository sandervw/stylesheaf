"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { Burst } from "./emblem"

/** A select: one pointed strip that opens into a stack. */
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

/** The pointed strip that opens the options. */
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
        "relative isolate flex w-fit min-w-64 cursor-pointer items-center justify-between gap-4 pr-16 pl-6 gk-text whitespace-nowrap text-gk-ink select-none hover:[--gk-edge:var(--color-gk-gold)] focus-visible:gk-ring aria-invalid:[--gk-edge:var(--color-gk-coral)] data-disabled:gk-dim data-placeholder:text-[#6d5f45] data-popup-open:*:invisible data-[size=default]:h-13 data-[size=default]:text-2xl data-[size=sm]:h-10 data-[size=sm]:text-lg *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5",
        className
      )}
      {...props}
    >
      <Cutout shape="pennant" className="text-gk-paper" />
      {children}
      <SelectPrimitive.Icon
        render={<span aria-hidden className="gk-wedge size-4 shrink-0" />}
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
            "relative max-h-(--available-height) min-w-(--anchor-width) overflow-x-hidden overflow-y-auto bg-gk-ground p-1 gk-text text-2xl text-gk-ink outline-none",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List className="grid gap-1.5">{children}</SelectPrimitive.List>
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
      className={classNames("px-5 py-1 text-base text-gk-paper", className)}
      {...props}
    />
  )
}

/** One option; the chosen one is coral, with a star. */
function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={classNames(
        "gk-volley group/item relative isolate flex h-13 w-full cursor-pointer items-center gap-3 pr-16 pl-6 whitespace-nowrap outline-none select-none data-disabled:pointer-events-none data-disabled:gk-dim data-highlighted:gk-ring data-selected:text-gk-edge forced-colors:data-highlighted:underline",
        className
      )}
      {...props}
    >
      <Cutout shape="pennant" className="text-gk-paper group-data-selected/item:text-gk-coral" />
      <SelectPrimitive.ItemText className="flex shrink-0 items-center whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <Burst className="gk-star hidden size-10 text-gk-gold group-data-selected/item:block" />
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
      className={classNames("pointer-events-none mx-3 my-1 border-t-2 border-gk-paper", className)}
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
      <span aria-hidden className="gk-wedge size-3.5 rotate-180 text-gk-paper" />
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
      <span aria-hidden className="gk-wedge size-3.5 text-gk-paper" />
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
