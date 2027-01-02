"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Board } from "./board"

const buttonVariants = cva(
  "wp-button relative isolate inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center gap-[0.4em] wp-label leading-none whitespace-nowrap select-none focus-visible:wp-ring disabled:pointer-events-none disabled:wp-dim active:translate-y-px [&_svg]:pointer-events-none [&>svg]:size-[1em]",
  {
    variants: {
      variant: {
        default: "text-wp-white hover:[--wp-edge:var(--color-wp-navy)]",
        secondary: "text-wp-navy hover:[--wp-edge:var(--color-wp-navy)]",
        outline: "text-wp-navy [--wp-edge:var(--color-wp-navy)] [--wp-edge-width:2.5px] hover:[--wp-edge-width:4px]",
        ghost: "text-wp-navy/80 hover:text-wp-navy",
        destructive: "text-wp-white hover:[--wp-edge:var(--color-wp-navy)]",
        link: "text-wp-navy underline decoration-wp-hot decoration-[0.12em] underline-offset-[0.25em] hover:decoration-wp-periwinkle focus-visible:wp-box-ring",
      },
      size: {
        default: "h-12 px-8 text-[22px]",
        xs: "h-7 px-3 text-sm",
        sm: "h-10 px-5 text-lg",
        lg: "h-14 px-9 text-[28px]",
        icon: "size-12 text-xl",
        "icon-xs": "size-7 text-sm",
        "icon-sm": "size-10 text-lg",
        "icon-lg": "size-14 text-2xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type Variant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>

/** Each variant's paint; variants without one are bare words. */
const PAINTS: Partial<Record<Variant, string>> = {
  default: "text-wp-hot",
  secondary: "text-wp-mint",
  outline: "text-wp-white",
  ghost: "text-wp-grey",
  destructive: "text-wp-night",
}

/** A leaning painted board to press. */
function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Component = asChild ? Slot.Root : "button"
  const paint = PAINTS[variant ?? "default"]
  return (
    <Component
      data-slot="button"
      className={classNames(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {paint && <Board lean="tag" className={paint} />}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Component>
  )
}

export { Button, buttonVariants }
