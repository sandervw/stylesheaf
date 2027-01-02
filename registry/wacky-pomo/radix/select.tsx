"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A select: a white well that opens a white list. */
const Select = SelectPrimitive.Root

/** A group of options. */
function SelectGroup({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" className={classNames("scroll-my-1 py-1", className)} {...props} />
}

/** The chosen option's label in the trigger. */
function SelectValue({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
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
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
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
      <SelectPrimitive.Icon asChild>
        <span aria-hidden className="wp-wedge size-4 shrink-0" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

/** The options, in a white list with a navy edge. */
function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={classNames(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-x-hidden overflow-y-auto border-2 border-wp-navy bg-wp-white p-1 wp-text text-lg font-medium text-wp-navy shadow-[5px_5px_0_var(--color-wp-haze)] outline-none",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className
        )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport data-position={position}>{children}</SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

/** A heading for a group of options. */
function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={classNames("px-3 py-1 text-sm text-wp-navy/70", className)}
      {...props}
    />
  )
}

/** One option; the highlighted one is mint, the chosen one periwinkle. */
function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={classNames(
        "flex h-10 w-full cursor-pointer items-center gap-3 px-3 whitespace-nowrap outline-none select-none data-disabled:pointer-events-none data-disabled:wp-dim data-highlighted:bg-wp-mint data-[state=checked]:bg-wp-periwinkle data-[state=checked]:text-wp-white forced-colors:data-highlighted:underline",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex shrink-0 items-center whitespace-nowrap">{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

/** A thin line between groups. */
function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={classNames("pointer-events-none mx-2 my-1 border-t-2 border-wp-paper", className)}
      {...props}
    />
  )
}

/** Scrolls the options up. */
function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={classNames("top-0 z-10 flex w-full cursor-default items-center justify-center bg-wp-white py-1", className)}
      {...props}
    >
      <span aria-hidden className="wp-wedge size-3 rotate-180" />
    </SelectPrimitive.ScrollUpButton>
  )
}

/** Scrolls the options down. */
function SelectScrollDownButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={classNames("bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-wp-white py-1", className)}
      {...props}
    >
      <span aria-hidden className="wp-wedge size-3" />
    </SelectPrimitive.ScrollDownButton>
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
