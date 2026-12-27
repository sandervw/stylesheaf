"use client"

import * as React from "react"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A stack of black rows that light up and unfold. */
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

/** One section: a row and the plate below it. */
function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={classNames("relative", className)}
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
          "cc-row cc-spark flex min-h-13 flex-1 cursor-pointer items-center justify-between gap-4 px-5 py-2.5 text-left cc-label text-xl text-cc-white hover:bg-[#17131c] hover:bg-none focus-visible:cc-ring aria-expanded:cc-lit aria-expanded:font-bold disabled:cc-dim",
          className
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden
          data-slot="accordion-trigger-icon"
          className="cc-plus shrink-0"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/** The section body: a pale plate wired to its row. */
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden data-[state=closed]:animate-[cc-fold_130ms_linear] data-[state=open]:animate-[cc-unfold_130ms_linear]"
      {...props}
    >
      <div
        className={classNames(
          "cc-panel mt-1.5 py-5 pr-6 pl-13 cc-text text-base leading-relaxed text-cc-ink [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a]:focus-visible:cc-ring [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        <span aria-hidden className="cc-plug" />
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
