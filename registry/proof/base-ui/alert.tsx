import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"

const alertVariants = cva(
  "group/alert pf-frame relative grid w-full gap-1 px-4 py-3 text-left pf-type text-base has-data-[slot=alert-action]:pr-20 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "",
        destructive: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** An inked notice. */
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
        "pf-label relative w-fit text-[17px] group-has-[>svg]/alert:col-start-2 group-data-[variant=destructive]/alert:pf-mark-error [&_a]:pf-mark-underline [&_a]:[--pf-aim-size:8px] [&_a]:focus-visible:pf-aim",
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
        "text-base text-balance text-pf-soft group-has-[>svg]/alert:col-start-2 group-data-[variant=destructive]/alert:mt-2 md:text-pretty [&_a]:pf-mark-underline [&_a]:[--pf-aim-size:8px] [&_a]:focus-visible:pf-aim [&_p:not(:last-child)]:mb-4",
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
