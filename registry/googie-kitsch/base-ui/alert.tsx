import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { Burst, Comet } from "./emblem"

const alertVariants = cva(
  "group/alert relative isolate grid w-full gap-1 py-6 pr-9 pl-22 gk-text text-left text-gk-ink has-data-[slot=alert-action]:pr-20 ",
  {
    variants: {
      variant: {
        default: "",
        destructive: "gk-towed overflow-x-clip pl-48 max-sm:pl-30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A turquoise strip; a warning is mustard, with a comet. */
function Alert({
  className,
  variant,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants>) {
  const isWarning = variant === "destructive"
  return (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      role="alert"
      className={classNames(alertVariants({ variant }), className)}
      {...props}
    >
      <Cutout shape="strip" className={isWarning ? "text-gk-mustard" : "text-gk-turquoise"} />
      {isWarning ? (
        <span aria-hidden className="gk-tow pointer-events-none absolute inset-0">
          <Comet className="absolute top-1/2 left-7 w-38 -translate-y-1/2 max-sm:w-22" />
        </span>
      ) : (
        <Burst className="absolute top-1/2 left-8 size-11 -translate-y-1/2 text-gk-edge" />
      )}
      {children}
    </div>
  )
}

/** The alert's heading. */
function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={classNames(
        "w-fit text-[27px] leading-tight [&_a]:gk-link [&_a]:focus-visible:gk-box-ring",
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
        "text-base text-balance md:text-pretty [&_a]:gk-link [&_a]:focus-visible:gk-box-ring [&_p:not(:last-child)]:mb-4",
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
