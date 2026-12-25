"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Clay, Coil, FreshClay } from "./clay"

/** A stack of clay slabs that open and close. */
function Accordion({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={classNames("flex w-full flex-col gap-4", className)}
      {...props}
    />
  )
}

/** One slab. */
function AccordionItem({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item data-slot="accordion-item" className={classNames("ic-slab relative isolate rounded-[30px]", className)} {...props}>
      <Coil />
      {children}
    </AccordionPrimitive.Item>
  )
}

/** The slab's heading, which toggles it. */
function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={classNames(
          "ic-ink relative isolate flex min-h-17 flex-1 cursor-pointer items-center rounded-[30px] py-4 pr-[12%] pl-7 text-left text-2xl leading-tight outline-none disabled:ic-dry",
          className
        )}
        {...props}
      >
        <Clay size="sm">
          <FreshClay edge="top" />
        </Clay>
        {children}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/** The slab's body, pressed on in fresh yellow clay. */
function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="ic-panel ic-panel-radix"
      {...props}
    >
      <div
        className={classNames(
          "ic-ink relative isolate rounded-[30px] pt-3 pr-[23%] pb-6 pl-7 text-xl leading-snug [&_a]:ic-anchor [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        <Clay size="sm" className="ic-bare">
          <FreshClay edge="bottom" />
        </Clay>
        <div className="ic-say">{children}</div>
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
