import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** The shape every glass badge shares. */
const BEAD = "cc-bead h-13 px-7 pb-1 cc-text text-base"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap focus-visible:cc-ring [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: `${BEAD} cc-glass-lime`,
        secondary: `${BEAD} cc-glass-pink`,
        destructive: "cc-board min-h-9 px-3.5 cc-lamp text-xl",
        outline: `${BEAD} cc-glass-violet`,
        ghost: "cc-text text-base",
        link: "cc-text text-base cc-link",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A glass bead, or warning lamps; `asChild` renders the child element instead. */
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
