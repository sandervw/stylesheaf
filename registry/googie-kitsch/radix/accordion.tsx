"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { Burst } from "./emblem"

/** A stack of turquoise bars that answer in place. */
function Accordion({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={classNames("flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  )
}

/** One bar, holding a question and its answer. */
function AccordionItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={classNames("group/item relative isolate flex items-stretch gk-text text-gk-ink has-[button:hover]:[--gk-edge:var(--color-gk-gold)] has-[button:focus-visible]:gk-ring max-sm:flex-col", className)}
      {...props}
    >
      <Cutout shape="bar" className="text-gk-turquoise" />
      {children}
    </AccordionPrimitive.Item>
  )
}

/** The section heading, which toggles it. */
function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex shrink-0 grow has-aria-expanded:grow-0">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={classNames(
          "group/question flex min-h-16 flex-1 cursor-pointer items-center justify-between gap-4 px-5 py-3 text-left text-[22px] outline-none disabled:gk-dim",
          className
        )}
        {...props}
      >
        {children}
        <Burst className="size-11 text-gk-edge group-aria-expanded/question:hidden" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/** The answer: a cream inset pointing back at its question. */
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="min-w-0 flex-1 overflow-hidden"
      {...props}
    >
      <div
        className={classNames(
          "gk-shoot-left gk-inset my-2 mr-2 flex min-h-12 flex-col justify-center py-2.5 pr-4 pl-8 text-lg leading-snug max-sm:ml-2 sm:h-[calc(100%-1rem)] [&_a]:gk-link [&_a]:focus-visible:gk-box-ring [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
