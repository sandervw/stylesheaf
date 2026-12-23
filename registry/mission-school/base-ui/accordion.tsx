"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"

import { cn as classNames } from "@/lib/utils"

/** A stack of kraft-paper strips that open and close. */
function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={classNames("flex w-full flex-col gap-2.5", className)}
      {...props}
    />
  )
}

/** One strip. */
function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={classNames("ms-scrap ms-paper-kraft relative [--ms-depth:8px] even:ms-tear-2", className)}
      {...props}
    />
  )
}

/** The strip's heading, which toggles it. */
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
          "group/accordion-trigger ms-focus relative flex flex-1 cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left font-ms-type text-base font-bold text-ms-ink aria-disabled:pointer-events-none aria-disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden
          data-slot="accordion-trigger-icon"
          className="ms-icon-chevron size-4 shrink-0 transition-transform motion-reduce:transition-none group-aria-expanded/accordion-trigger:rotate-180"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

/** The strip's body. */
function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden font-ms-type text-base text-ms-ink transition-[height] duration-200 motion-reduce:transition-none data-ending-style:h-0 data-starting-style:h-0"
      {...props}
    >
      <div
        className={classNames(
          "px-4 pb-3 [&_a]:ms-mark-underline [&_a]:ms-focus [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
