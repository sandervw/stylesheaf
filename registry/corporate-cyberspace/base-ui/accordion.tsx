"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"

import { cn as classNames } from "@/lib/utils"

/** A stack of black rows that light up and unfold. */
function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={classNames("flex w-full flex-col gap-1.5", className)}
      {...props}
    />
  )
}

/** One section: a row and the plate below it. */
function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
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
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={classNames(
          "cc-row cc-spark flex min-h-13 flex-1 cursor-pointer items-center justify-between gap-4 px-5 py-2.5 text-left cc-label text-xl text-cc-white hover:bg-[#17131c] hover:bg-none focus-visible:cc-ring aria-expanded:cc-lit aria-expanded:font-bold data-disabled:cc-dim",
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
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-130 ease-linear motion-reduce:transition-none data-ending-style:h-0 data-starting-style:h-0"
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
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
