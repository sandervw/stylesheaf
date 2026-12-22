"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A framed stack of sections that open and close. */
function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={classNames("pf-frame flex w-full flex-col", className)}
      {...props}
    />
  )
}

/** One section, ruled off from the next. */
function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={classNames("relative not-last:pf-rule", className)}
      {...props}
    />
  )
}

/** The section heading, which toggles it. */
function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={classNames(
          "group/accordion-trigger relative flex flex-1 cursor-pointer items-center justify-start gap-3 px-4 py-3 text-left pf-type pf-label text-[17px] focus-visible:pf-aim disabled:pointer-events-none disabled:opacity-45",
          className
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden
          data-slot="accordion-trigger-icon"
          className="pf-icon-triangle order-first size-3 shrink-0 -rotate-90 transition-transform group-data-[state=open]/accordion-trigger:rotate-0"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/** The section body. */
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden pf-type text-base"
      {...props}
    >
      <div
        className={classNames(
          "px-4 pb-3 pl-10 [&_a]:pf-mark-underline [&_a]:[--pf-aim-size:8px] [&_a]:focus-visible:pf-aim [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
