"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Coil, Seat } from "./clay"
import { WoodBlock } from "./wood"

/** Tabs: a row of wooden blocks and the panel they switch. */
function Tabs({ className, orientation = "horizontal", ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={classNames("group/tabs flex gap-4 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit max-w-full flex-wrap items-end gap-x-8 gap-y-10 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:items-stretch group-data-[orientation=vertical]/tabs:gap-10",
  {
    variants: {
      variant: {
        default: "ic-shelf",
        line: "py-3",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** The row of blocks. */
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

/** One block; the chosen one stands taller, on green clay. */
function TabsTrigger({ className, children, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={classNames(
        "ic-tab ic-ink relative isolate inline-flex cursor-pointer items-center justify-center text-xl whitespace-nowrap outline-none disabled:ic-dry [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    >
      <Coil />
      <Seat half="back" />
      <WoodBlock className="ic-tab-block">{children}</WoodBlock>
      <Seat half="front" />
    </TabsPrimitive.Trigger>
  )
}

/** The panel a tab shows. */
function TabsContent({ className, children, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={classNames("ic-ink relative isolate flex-1 rounded-[24px] text-xl outline-none", className)}
      {...props}
    >
      <Coil className="[--ic-coil-gap:-15px]" />
      {children}
    </TabsPrimitive.Content>
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
