import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A frame shown only while disabled or busy. */
const UNFRAMED = "pf-frame not-disabled:not-aria-busy:before:hidden"

const buttonVariants = cva(
  "pf-type pf-label relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap select-none hover:z-1 focus-visible:z-1 focus-visible:pf-aim disabled:pointer-events-none disabled:pf-tint aria-busy:pf-busy [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "pf-solid pf-ink-pull text-(--color-pf-paper)",
        secondary: "pf-frame pf-ink-roll",
        outline: "pf-frame pf-ink-roll",
        ghost: UNFRAMED,
        destructive: "pf-frame pf-mark-dele",
        link: `${UNFRAMED} pf-mark-underline [--pf-underline-place:calc(50%+0.7em)]`,
      },
      size: {
        default: "h-11 px-7 text-[17px]",
        xs: "h-7 px-2.5 text-xs",
        sm: "h-9 px-5 text-sm",
        lg: "h-14 px-8 text-xl",
        icon: "size-10",
        "icon-xs": "size-7",
        "icon-sm": "size-8",
        "icon-lg": "size-12",
      },
      mark: {
        none: "",
        stet: "pf-mark-stet",
        ok: "pf-mark-ok",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      mark: "none",
    },
  }
)

/** A press-printed button; `mark` adds an editor's note. */
function Button({
  className,
  variant = "default",
  size = "default",
  mark = "none",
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
      className={classNames(buttonVariants({ variant, size, mark, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
