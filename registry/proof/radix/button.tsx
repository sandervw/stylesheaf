import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

const buttonVariants = cva(
  "pf-type pf-label relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap select-none active:translate-y-px focus-visible:pf-focus-box disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "pf-solid text-pf-paper",
        secondary: "pf-solid [--pf-colour:color-mix(in_oklab,var(--color-pf-ink)_16%,transparent)]",
        outline: "pf-frame",
        ghost: "hover:pf-frame",
        destructive: "pf-frame text-pf-mark",
        link: "underline decoration-2 underline-offset-4",
      },
      size: {
        default: "h-11 px-6 text-sm",
        xs: "h-7 px-2.5 text-xs",
        sm: "h-8 px-3.5 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "size-10",
        "icon-xs": "size-7",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/** A press-printed button; `asChild` renders the child element instead. */
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Component = asChild ? Slot.Root : "button"
  return (
    <Component
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={classNames(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
