"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { Burst } from "./emblem"

/** A select: one pointed strip that opens into a stack. */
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
      className={classNames("scroll-my-1 py-1", className)}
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

/** The pointed strip that opens the options. */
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
        "relative isolate flex w-fit min-w-64 cursor-pointer items-center justify-between gap-4 pr-16 pl-6 gk-text whitespace-nowrap text-gk-ink select-none hover:[--gk-edge:var(--color-gk-gold)] focus-visible:gk-ring aria-invalid:[--gk-edge:var(--color-gk-coral)] disabled:gk-dim data-placeholder:text-[#6d5f45] data-[state=open]:*:invisible data-[size=default]:h-13 data-[size=default]:text-2xl data-[size=sm]:h-10 data-[size=sm]:text-lg *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5",
        className
      )}
      {...props}
    >
      <Cutout shape="pennant" className="text-gk-paper" />
      {children}
      <SelectPrimitive.Icon asChild>
        <span aria-hidden className="gk-wedge size-4 shrink-0" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

/** The options, stacked over the trigger; each shows once. */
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
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) bg-gk-ground p-1 gk-text text-2xl text-gk-ink",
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
          className="grid gap-1.5"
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
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={classNames(
        "gk-volley group/item relative isolate flex h-13 w-full cursor-pointer items-center gap-3 pr-16 pl-6 whitespace-nowrap outline-none select-none data-disabled:pointer-events-none data-disabled:gk-dim data-highlighted:gk-ring data-[state=checked]:text-gk-edge forced-colors:data-highlighted:underline",
        className
      )}
      {...props}
    >
      <Cutout shape="pennant" className="text-gk-paper group-data-[state=checked]/item:text-gk-coral" />
      <SelectPrimitive.ItemText>
        {children}
      </SelectPrimitive.ItemText>
      <Burst className="gk-star hidden size-10 text-gk-gold group-data-[state=checked]/item:block" />
    </SelectPrimitive.Item>
  )
}

/** A thin line between groups. */
function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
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
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={classNames("z-10 flex cursor-default items-center justify-center py-1", className)}
      {...props}
    >
      <span aria-hidden className="gk-wedge size-3.5 rotate-180 text-gk-paper" />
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
      <span aria-hidden className="gk-wedge size-3.5 text-gk-paper" />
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
