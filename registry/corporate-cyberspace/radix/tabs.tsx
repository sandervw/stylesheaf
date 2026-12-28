"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** Tabs: a strip of labels and the panel they switch. */
function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={classNames(
        "group/tabs relative flex data-[orientation=horizontal]:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative inline-flex w-fit items-center justify-center group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "gap-px",
        line: "gap-2",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** The strip of tab labels. */
function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={classNames(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

/** One tab label; the active one lights up lime. */
function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={classNames(
        "cc-tab inline-flex h-13 flex-1 cursor-pointer items-center justify-center gap-1.5 px-4 pt-0.5 cc-text text-base whitespace-nowrap focus-visible:z-1 focus-visible:cc-ring disabled:cc-dim sm:px-6 group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

/** The panel a tab shows, wired to the strip. */
function TabsContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={classNames("flex-1 pt-4 pl-10 cc-text text-base leading-relaxed text-cc-white outline-none cc-wire [--cc-wire-drop:1.85rem] [--cc-wire-rise:1rem] focus-visible:cc-ring group-data-[orientation=vertical]/tabs:before:hidden", className)}
      {...props}
    >
      <span aria-hidden className="cc-bolt group-data-[orientation=vertical]/tabs:hidden" />
      {children}
    </TabsPrimitive.Content>
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
