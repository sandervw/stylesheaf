import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import { Board } from "./board"
import { Lettering } from "./lettering"

/** A lilac board, leaning its own way. */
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
        "group/card relative isolate flex flex-col gap-4 px-(--card-spacing) py-[calc(var(--card-spacing)*0.9)] wp-text text-lg font-medium text-wp-navy [--card-spacing:--spacing(8)] data-[size=sm]:gap-3 data-[size=sm]:[--card-spacing:--spacing(5)]",
        className
      )}
      {...props}
    >
      <Board className="text-wp-lavender" />
      {children}
    </div>
  )
}

/** The card's top. */
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={classNames(
        "grid auto-rows-min grid-cols-[1fr_auto] items-start gap-2 has-data-[slot=card-description]:grid-rows-[auto_auto]",
        className
      )}
      {...props}
    />
  )
}

/** The card's heading. */
function CardTitle({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={classNames("col-start-1 -rotate-2 wp-display text-4xl group-data-[size=sm]/card:text-2xl", className)}
      {...props}
    >
      <Lettering>{children}</Lettering>
    </div>
  )
}

/** The card's supporting line. */
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={classNames("col-start-1 text-xl leading-snug font-medium", className)}
      {...props}
    />
  )
}

/** A control pinned to the header's corner. */
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={classNames("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  )
}

/** The card's body. */
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={classNames("leading-relaxed", className)} {...props} />
}

/** The card's actions. */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-footer" className={classNames("flex items-center gap-3", className)} {...props} />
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
