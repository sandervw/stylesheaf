import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

const buttonVariants = cva(
  "ms-scrap ms-focus relative inline-flex [--ms-depth:6px] [--ms-lift:9px] shrink-0 cursor-pointer items-center justify-center gap-2 font-ms-type font-bold whitespace-nowrap text-ms-ink transition-transform motion-reduce:transition-none select-none hover:-translate-y-px active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "ms-paper-red",
        secondary: "ms-paper-teal",
        outline: "ms-paper-bone",
        ghost: "ms-paper-none hover:ms-paper-bone",
        destructive: "ms-paper-ink text-ms-bone",
        link: "ms-paper-none ms-mark-underline [--ms-underline-place:calc(50%+0.7em)]",
      },
      size: {
        default: "h-11 px-6 text-base",
        xs: "h-7 px-2.5 text-sm",
        sm: "h-8 px-3.5 text-sm",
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

/** A torn-paper button; `asChild` renders the child element instead. */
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
