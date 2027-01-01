import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"
import { Board } from "./board"
import { Lettering } from "./lettering"

const alertVariants = cva(
  "group/alert relative isolate grid w-full gap-0.5 py-4 pr-8 pl-20 wp-text text-left has-data-[slot=alert-action]:pr-20",
  {
    variants: {
      variant: {
        default: "text-wp-navy",
        destructive: "text-wp-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A yellow board with a round mark; a warning is hot pink. */
function Alert({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  const isWarning = variant === "destructive"
  return (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      role="alert"
      className={classNames(alertVariants({ variant }), className)}
      {...props}
    >
      <Board className={isWarning ? "text-wp-hot" : "text-wp-yellow"} />
      <span
        aria-hidden
        className={classNames(
          "absolute top-1/2 left-7 grid size-9 -translate-y-1/2 place-items-center rounded-full wp-display text-2xl text-wp-white forced-colors:border",
          isWarning ? "bg-wp-night" : "bg-wp-periwinkle"
        )}
      >
        !
      </span>
      {children}
    </div>
  )
}

/** The alert's heading. */
function AlertTitle({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={classNames("w-fit -rotate-2 wp-display text-3xl text-current [&_a]:underline", className)}
      {...props}
    >
      <Lettering>{children}</Lettering>
    </div>
  )
}

/** The alert's message. */
function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={classNames(
        "text-lg font-medium text-balance md:text-pretty [&_a]:underline [&_a]:decoration-[0.1em] [&_a]:underline-offset-[0.2em] [&_a]:focus-visible:wp-box-ring [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

/** A control pinned to the alert's corner. */
function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-action" className={classNames("absolute top-3 right-4", className)} {...props} />
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
