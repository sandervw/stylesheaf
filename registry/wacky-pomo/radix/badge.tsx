import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex h-8 w-fit shrink-0 items-center justify-center gap-1.5 rounded-[0.7rem_0.5rem_0.8rem_0.45rem] px-3.5 wp-label text-lg whitespace-nowrap focus-visible:wp-box-ring [&>svg]:pointer-events-none [&>svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "-rotate-2 bg-wp-yellow text-wp-navy",
        secondary: "rotate-1 bg-wp-periwinkle text-wp-white",
        destructive: "-rotate-1 bg-wp-hot text-wp-white",
        outline: "rotate-2 bg-wp-lilac text-wp-navy",
        ghost: "text-wp-navy",
        link: "text-wp-navy underline decoration-wp-hot decoration-[0.12em] underline-offset-[0.25em]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A small tilted chip of paint; `asChild` renders the child instead. */
function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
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
