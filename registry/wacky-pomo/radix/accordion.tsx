"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A stack of white strips that answer in place. */
function Accordion({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={classNames("flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  )
}

/** One strip, holding a question and its answer. */
function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={classNames("bg-wp-white wp-text text-wp-navy", className)}
      {...props}
    />
  )
}

/** The question, with a triangle that turns down when open. */
function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={classNames(
          "group/question flex min-h-8 flex-1 cursor-pointer items-center gap-3 px-4 py-1 text-left text-[17px] outline-none hover:bg-wp-paper focus-visible:wp-box-ring data-disabled:wp-dim",
          className
        )}
        {...props}
      >
        <span aria-hidden className="wp-wedge size-3.5 shrink-0 -rotate-90 group-aria-expanded/question:rotate-0" />
        {children}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/** The answer, set in under its question. */
function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content data-slot="accordion-content" {...props}>
      <div
        className={classNames(
          "border-t-2 border-wp-paper py-1.5 pr-4 pl-10 text-[15px] leading-snug font-medium [&_a]:underline [&_a]:focus-visible:wp-box-ring [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
