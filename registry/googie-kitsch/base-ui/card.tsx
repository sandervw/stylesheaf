import * as React from "react"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { Atom } from "./emblem"
import { Lettering } from "./lettering"

/** A cream sign over a coral one, on a starry board. */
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
        "group/card relative isolate py-8 pl-9 gk-text text-base text-gk-ink [--card-spacing:--spacing(7)] data-[size=sm]:[--card-spacing:--spacing(4)]",
        className
      )}
      {...props}
    >
      <Cutout shape="board" sky className="right-[3%]" />
      <Cutout shape="cloud" className="right-[12%] -left-[3%] text-gk-coral" />
      <div className="gk-pebble flex flex-col gap-4 bg-gk-paper px-(--card-spacing) py-[calc(var(--card-spacing)*1.2)]">
        {children}
      </div>
    </div>
  )
}

/** The card's top, with an atom unless an action is there. */
function CardHeader({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={classNames(
        "group/card-header @container/card-header grid auto-rows-min grid-cols-[1fr_auto] items-start gap-3 has-data-[slot=card-description]:grid-rows-[auto_auto]",
        className
      )}
      {...props}
    >
      {children}
      <Atom className="col-start-2 row-span-2 row-start-1 hidden w-24 text-gk-ink @2xs/card-header:block group-has-data-[slot=card-action]/card-header:hidden! group-data-[size=sm]/card:w-14" />
    </div>
  )
}

/** The card's heading. */
function CardTitle({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={classNames(
        "col-start-1 text-4xl leading-tight @2xs/card-header:text-6xl [--gk-block-ink:var(--color-gk-coral)] group-data-[size=sm]/card:text-3xl",
        className
      )}
      {...props}
    >
      <Lettering underlined>{children}</Lettering>
    </div>
  )
}

/** The card's supporting line. */
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={classNames("col-start-1 text-lg leading-snug", className)}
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
      className={classNames("leading-relaxed", className)}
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
        "flex items-center gap-3",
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
