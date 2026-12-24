"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Clay, KeptPrint } from "./clay"

/** A select: a yellow lump that drops white ones. */
function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

/** A group of options. */
function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={classNames("grid scroll-my-1 gap-1 py-1", className)}
      {...props}
    />
  )
}

/** The chosen option's label in the trigger. */
function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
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
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={classNames(
        "ic-ink ic-press relative isolate flex w-fit min-w-44 cursor-pointer items-center justify-between gap-4 px-7 whitespace-nowrap outline-none select-none disabled:ic-dry data-[size=default]:h-14 data-[size=default]:rounded-[28px] data-[size=default]:text-2xl data-[size=sm]:h-11 data-[size=sm]:rounded-[22px] data-[size=sm]:text-lg [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <Clay tone="yellow" size="sm" />
      {children}
      <SelectPrimitive.Icon asChild>
        <span aria-hidden className="ic-wedge size-4 shrink-0" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

/** The options, tumbling out below the trigger. */
function SelectContent({
  className,
  children,
  position = "popper",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={classNames(
          "ic-ink relative z-50 flex max-h-(--radix-select-content-available-height) flex-col text-xl",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1.5 data-[side=left]:-translate-x-1.5 data-[side=right]:translate-x-1.5 data-[side=top]:-translate-y-1.5",
          className
        )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          data-position={position}
          className="ic-options grid gap-1 data-[position=popper]:min-w-[calc(var(--radix-select-trigger-width)+2rem)]"
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

/** A heading for a group of options. */
function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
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
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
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
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

/** A thin coil between groups. */
function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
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
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={classNames("z-10 flex cursor-default items-center justify-center py-1", className)}
      {...props}
    >
      <span aria-hidden className="ic-wedge size-3.5 rotate-180" />
    </SelectPrimitive.ScrollUpButton>
  )
}

/** Scrolls the options down. */
function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={classNames("z-10 flex cursor-default items-center justify-center py-1", className)}
      {...props}
    >
      <span aria-hidden className="ic-wedge size-3.5" />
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
