"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Stars } from "./cutout"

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
  "group/tabs-list relative inline-flex w-fit items-center justify-center max-sm:w-full group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "items-end",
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

/** One arched sign over stars; the active one stands taller. */
function TabsTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={classNames(
        "group/tab gk-arch inline-flex h-32 min-w-fit flex-1 cursor-pointer items-start justify-center px-3 pt-5 gk-text text-lg whitespace-nowrap focus-visible:z-1 focus-visible:gk-box-ring disabled:gk-dim aria-selected:-mx-0.5 aria-selected:h-37 aria-selected:text-xl sm:text-2xl sm:aria-selected:text-[26px] sm:min-w-32 sm:aria-selected:min-w-40 [--gk-burst-at:50%_45%] [--gk-burst-size:3rem] aria-selected:[--gk-burst-size:4.4rem] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <Stars className="gk-arch-sky h-17 group-aria-selected/tab:h-21" />
      <span className="inline-flex -skew-y-7 items-center gap-1.5">{children}</span>
    </TabsPrimitive.Trigger>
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
      className={classNames("flex-1 pt-4 gk-text text-lg leading-relaxed text-gk-paper outline-none focus-visible:gk-box-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
