"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** Tabs: a row of white labels and the panel they switch. */
function Tabs({ className, orientation = "horizontal", ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={classNames("group/tabs flex data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-stretch max-sm:w-full group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "gap-0.5",
        line: "gap-3",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** The row of tab labels. */
function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={classNames(tabsListVariants({ variant }), className)}
      {...props}
    />
  )
}

/** One white label; the chosen one is hot pink. */
function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={classNames(
        "inline-flex h-9 min-w-fit flex-1 cursor-pointer items-center justify-center gap-1.5 bg-wp-white px-5 wp-text text-lg font-medium whitespace-nowrap text-wp-navy hover:bg-wp-paper focus-visible:z-1 focus-visible:wp-box-ring disabled:wp-dim aria-disabled:wp-dim aria-selected:bg-wp-hot aria-selected:text-wp-white forced-colors:aria-selected:underline [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

/** The panel a tab shows. */
function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={classNames(
        "flex-1 border-2 border-wp-navy/30 bg-wp-white px-4 py-4 wp-text text-lg font-medium text-wp-navy outline-none focus-visible:wp-box-ring",
        className
      )}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
