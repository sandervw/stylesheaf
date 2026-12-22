import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

const badgeVariants = cva(
  "ms-scrap ms-round ms-tear-3 [--ms-depth:5px] ms-focus relative inline-flex h-7 w-fit shrink-0 items-center justify-center gap-1 px-3.5 font-ms-type text-sm whitespace-nowrap text-ms-ink [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "ms-paper-red",
        secondary: "ms-paper-teal",
        destructive: "ms-paper-ink text-ms-bone",
        outline: "ms-paper-bone",
        ghost: "ms-paper-none",
        link: "ms-paper-none ms-mark-underline [--ms-underline-place:calc(50%+0.7em)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A small torn-paper label; `asChild` renders the child element instead. */
function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot.Root : "span"
  return (
    <Component
      data-slot="badge"
      data-variant={variant}
      className={classNames(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
