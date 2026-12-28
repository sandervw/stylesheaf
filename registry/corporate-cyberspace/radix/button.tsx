"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Lettering } from "./lettering"


const buttonVariants = cva(
  "inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center gap-[0.35em] text-left lowercase select-none focus-visible:cc-ring disabled:pointer-events-none disabled:cc-dim [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[0.8em]",
  {
    variants: {
      variant: {
        default: "cc-push cc-lime",
        secondary: "cc-push cc-violet",
        outline: "cc-key pb-2",
        ghost: "hover:cc-lit",
        destructive: "cc-push cc-orange",
        link: "cc-link",
      },
      size: {
        default: "min-h-15 py-3 pr-8 pl-6 text-[30px] [--cc-rim:12px]",
        xs: "min-h-8 py-1.5 pr-4.5 pl-3.5 text-[15px] [--cc-rim:6px]",
        sm: "min-h-11 py-2 pr-6 pl-4.5 text-[21px] [--cc-rim:9px]",
        lg: "min-h-22 py-4 pr-12 pl-9 text-[46px] [--cc-rim:16px]",
        icon: "size-13 text-[22px] [--cc-rim:10px]",
        "icon-xs": "size-8 text-[13px] [--cc-rim:6px]",
        "icon-sm": "size-10 text-[17px] [--cc-rim:8px]",
        "icon-lg": "size-18 text-[32px] [--cc-rim:14px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const LETTERED = ["default", "secondary", "destructive"]

/** The button's words: wide lettering when lit, plain type when not. */
function Label({ variant, children }: { variant: string; children: React.ReactNode }) {
  if (LETTERED.includes(variant)) {
    return <Lettering>{children}</Lettering>
  }
  return <span className="contents cc-text text-[0.55em]">{children}</span>
}

/** A lettered button lit up in clear plastic. */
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
  return (
    <Component
      data-slot="button"
      className={classNames(buttonVariants({ variant, size, className }))}
      {...props}
    >
      <Slot.Slottable child={children}>{(words) => <Label variant={variant ?? "default"}>{words}</Label>}</Slot.Slottable>
    </Component>
  )
}

export { Button, buttonVariants }
