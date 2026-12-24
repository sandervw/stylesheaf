import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import { Clay } from "./clay"

/** A big slab of white clay. */
function Card({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={classNames(
        "group/card ic-ground ic-stamp relative isolate flex flex-col gap-(--card-spacing) rounded-[44px] py-(--card-spacing) text-lg leading-snug [--card-spacing:--spacing(7)] data-[size=sm]:rounded-[36px] data-[size=sm]:[--card-spacing:--spacing(5)]",
        className
      )}
      {...props}
    >
      <Clay size="lg" />
      {children}
    </div>
  )
}

/** The card's title row, with room for an action. */
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={classNames(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-3 px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]",
        className
      )}
      {...props}
    />
  )
}

/** The card's heading. */
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={classNames(
        "ic-heading ic-rolled w-fit text-4xl group-data-[size=sm]/card:text-3xl",
        className
      )}
      {...props}
    />
  )
}

/** The card's supporting line. */
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={classNames("text-xl", className)}
      {...props}
    />
  )
}

/** A control pinned to the header's corner. */
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={classNames(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

/** The card's body. */
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={classNames("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

/** The card's actions. */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={classNames(
        "flex items-center gap-3 px-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
