"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Clay } from "./clay"

const buttonVariants = cva(
  "ic-ink ic-press relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap outline-none select-none disabled:ic-dry data-disabled:ic-dry aria-disabled:ic-dry [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.1em]",
  {
    variants: {
      variant: {
        default: "",
        secondary: "",
        outline: "ic-on-paper",
        ghost: "[&:not(:hover,:focus-visible,:active)>[data-slot=clay]]:opacity-0",
        destructive: "ic-chalk",
        link: "ic-underlined",
      },
      size: {
        default: "h-14 rounded-[28px] px-7 text-2xl",
        xs: "h-9 rounded-[18px] px-4 text-sm",
        sm: "h-11 rounded-[22px] px-5 text-lg",
        lg: "h-20 rounded-[32px] px-10 text-4xl",
        icon: "size-14 rounded-[26px] text-2xl",
        "icon-xs": "size-9 rounded-[18px] text-sm",
        "icon-sm": "size-11 rounded-[21px] text-lg",
        "icon-lg": "size-20 rounded-[32px] text-4xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const TONES = {
  default: "green",
  secondary: "white",
  outline: "white",
  ghost: "white",
  destructive: "black",
  link: "white",
} as const
const SHAPES: Record<string, string> = { outline: "ic-loop", link: "ic-bare" }

/** A lump of clay with its label pressed in. */
function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot.Root : "button"
  const kind = variant ?? "default"
  return (
    <Component data-slot="button" className={classNames(buttonVariants({ variant, size, className }))} {...props}>
      <Clay tone={TONES[kind]} size={size?.endsWith("lg") ? "md" : "sm"} className={SHAPES[kind]} />
      <Slot.Slottable>{children}</Slot.Slottable>
    </Component>
  )
}

export { Button, buttonVariants }
