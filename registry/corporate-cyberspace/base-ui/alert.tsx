import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"

const alertVariants = cva(
  "group/alert relative grid w-full gap-1.5 px-5 py-4 text-left has-data-[slot=alert-action]:pr-20 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "cc-row cc-strip pl-8 text-cc-white",
        destructive: "cc-board",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A black notice edged in film; a warning lights the lamps. */
function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      role="alert"
      className={classNames(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

/** The alert's heading. */
function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={classNames(
        "relative w-fit cc-label text-xl font-bold group-has-[>svg]/alert:col-start-2 group-data-[variant=destructive]/alert:cc-lamp group-data-[variant=destructive]/alert:text-[28px] group-data-[variant=destructive]/alert:leading-tight [&_a]:cc-link [&_a]:focus-visible:cc-ring",
        className
      )}
      {...props}
    />
  )
}

/** The alert's message. */
function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={classNames(
        "cc-label text-lg text-balance group-has-[>svg]/alert:col-start-2 md:text-pretty [&_a]:cc-link [&_a]:focus-visible:cc-ring [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

/** A control pinned to the alert's corner. */
function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={classNames("absolute top-2.5 right-3", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
