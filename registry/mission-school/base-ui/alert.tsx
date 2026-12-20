import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"

const alertVariants = cva(
  "group/alert ms-scrap ms-tear-2 relative [--ms-depth:12px] grid w-full gap-0.5 px-4 py-3 text-left font-ms-type text-base text-ms-ink has-data-[slot=alert-action]:pr-20 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "ms-paper-bone",
        destructive: "ms-paper-red",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A torn notice; a `character` stands beside it. */
function Alert({
  className,
  variant,
  character,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & { character?: React.ReactNode }) {
  const alert = (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      role="alert"
      className={classNames(alertVariants({ variant }), className)}
      {...props}
    />
  )
  if (!character) return alert
  return (
    <div data-slot="alert-figure" className="flex w-full items-end gap-2">
      <div data-slot="alert-character" className="w-20 shrink-0">
        {character}
      </div>
      {alert}
    </div>
  )
}

/** The alert's heading. */
function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={classNames(
        "font-bold group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3",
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
        "text-base text-balance text-ms-soft group-has-[>svg]/alert:col-start-2 group-data-[variant=destructive]/alert:text-ms-ink md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4",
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
