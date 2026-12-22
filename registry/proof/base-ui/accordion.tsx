"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"

import { cn as classNames } from "@/lib/utils"

/** A framed stack of sections that open and close. */
function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={classNames("pf-frame flex w-full flex-col", className)}
      {...props}
    />
  )
}

/** One section, ruled off from the next. */
function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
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
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={classNames(
          "group/accordion-trigger relative flex flex-1 cursor-pointer items-center justify-start gap-3 px-4 py-3 text-left pf-type pf-label text-[17px] focus-visible:pf-aim aria-disabled:pointer-events-none aria-disabled:opacity-45",
          className
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden
          data-slot="accordion-trigger-icon"
          className="pf-icon-triangle order-first size-3 shrink-0 -rotate-90 transition-transform group-aria-expanded/accordion-trigger:rotate-0"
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
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden pf-type text-base transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0"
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
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
