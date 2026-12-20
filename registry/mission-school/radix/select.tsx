"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A select: a paper slip that opens a torn sheet of options. */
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
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

/** The paper slip that opens the options. */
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
        "ms-scrap ms-paper-page ms-tear-2 ms-focus relative flex w-fit min-w-40 cursor-pointer items-center justify-between gap-3 px-3 font-ms-type text-sm whitespace-nowrap text-ms-ink select-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ms-mark-error data-placeholder:text-ms-soft data-[size=default]:h-10 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <span aria-hidden className="ms-icon-chevron size-4 shrink-0" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

/** The options, on a torn sheet below the trigger. */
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
          "ms-scrap ms-paper-page ms-tear-3 relative z-50 max-h-(--radix-select-content-available-height) min-w-40 origin-(--radix-select-content-transform-origin) py-2 font-ms-type text-sm text-ms-ink",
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
          className="data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)"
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
      className={classNames("px-4 py-1 text-xs text-ms-soft", className)}
      {...props}
    />
  )
}

/** One option; the chosen one is bracketed in red pencil. */
function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={classNames(
        "group/select-item relative flex w-full cursor-default items-center px-4 py-1.5 outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-ms-teal/45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span className="flex flex-1 items-center gap-1 whitespace-nowrap group-data-[state=checked]/select-item:before:font-ms-hand group-data-[state=checked]/select-item:before:text-xl group-data-[state=checked]/select-item:before:leading-none group-data-[state=checked]/select-item:before:text-ms-mark group-data-[state=checked]/select-item:before:content-['['] group-data-[state=checked]/select-item:after:font-ms-hand group-data-[state=checked]/select-item:after:text-xl group-data-[state=checked]/select-item:after:leading-none group-data-[state=checked]/select-item:after:text-ms-mark group-data-[state=checked]/select-item:after:content-[']']">
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      </span>
    </SelectPrimitive.Item>
  )
}

/** A pencil line between groups. */
function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={classNames("pointer-events-none mx-3 my-1 border-t-2 border-dashed border-ms-ink/25", className)}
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
      <span aria-hidden className="ms-icon-chevron size-4 rotate-180" />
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
      <span aria-hidden className="ms-icon-chevron size-4" />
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
