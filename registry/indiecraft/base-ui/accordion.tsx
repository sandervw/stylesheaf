"use client"

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"

import { cn as classNames } from "@/lib/utils"
import { Clay, Coil, FreshClay } from "./clay"

/** A stack of clay slabs that open and close. */
function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={classNames("flex w-full flex-col gap-4", className)}
      {...props}
    />
  )
}

/** One slab. */
function AccordionItem({ className, children, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item data-slot="accordion-item" className={classNames("ic-slab relative isolate rounded-[30px]", className)} {...props}>
      <Coil />
      {children}
    </AccordionPrimitive.Item>
  )
}

/** The slab's heading, which toggles it. */
function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={classNames(
          "ic-ink relative isolate flex min-h-17 flex-1 cursor-pointer items-center rounded-[30px] py-4 pr-[12%] pl-7 text-left text-2xl leading-tight outline-none data-disabled:ic-dry",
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
function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="ic-panel h-(--accordion-panel-height) transition-[height] duration-250 ease-out data-ending-style:h-0 data-starting-style:h-0"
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
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
