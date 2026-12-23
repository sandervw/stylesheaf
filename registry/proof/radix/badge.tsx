import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

const badgeVariants = cva(
  "pf-pill pf-type pf-label relative inline-flex h-7.5 w-fit shrink-0 items-center justify-center gap-1 px-3.5 text-base whitespace-nowrap focus-visible:pf-aim [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "pf-pill-solid text-(--color-pf-paper)",
        secondary: "pf-pill-solid [--pf-colour:color-mix(in_oklab,var(--color-pf-ink)_16%,transparent)]",
        destructive: "text-pf-mark",
        outline: "",
        ghost: "before:hidden",
        link: "before:hidden pf-mark-underline [--pf-underline-place:calc(50%+0.7em)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A small inked label; `asChild` renders the child element instead. */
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
