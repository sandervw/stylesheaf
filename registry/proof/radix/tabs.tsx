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
        "group/tabs flex gap-3 data-[orientation=horizontal]:flex-col",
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
        default: "pf-frame",
        line: "px-1 py-1",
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

/** One tab label; the active one is circled in red pencil. */
function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={classNames(
        "relative inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 px-3 py-2.5 sm:px-5 pf-type pf-label text-[17px] whitespace-nowrap text-pf-soft not-last:border-r-2 border-pf-ink hover:text-pf-ink focus-visible:pf-aim disabled:pointer-events-none disabled:opacity-45 group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start data-[state=active]:text-pf-ink data-[state=active]:pf-mark-circle [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

/** The panel a tab shows. */
function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={classNames("relative flex-1 pf-type text-base outline-none focus-visible:pf-aim", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
