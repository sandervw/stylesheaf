"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Clay } from "./clay"

const badgeVariants = cva(
  "ic-ink ic-press relative isolate inline-flex h-10 w-fit shrink-0 items-center justify-center gap-1 rounded-full px-5 text-lg whitespace-nowrap outline-none [&>svg]:pointer-events-none [&>svg]:size-4!",
  {
    variants: {
      variant: {
        default: "",
        secondary: "",
        destructive: "ic-chalk",
        outline: "",
        ghost: "[&:not(:hover,:focus-visible)>[data-slot=clay]]:opacity-0",
        link: "ic-underlined",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const TONES = {
  default: "green",
  secondary: "yellow",
  destructive: "black",
  outline: "white",
  ghost: "white",
  link: "white",
} as const

/** A small round lump of clay; `asChild` renders the child element instead. */
function Badge({
  className,
  variant,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot.Root : "span"
  const kind = variant ?? "default"
  return (
    <Component data-slot="badge" data-variant={kind} className={classNames(badgeVariants({ variant }), className)} {...props}>
      <Clay tone={TONES[kind]} size="sm" className={kind === "link" ? "ic-bare" : undefined} />
      <Slot.Slottable>{children}</Slot.Slottable>
    </Component>
  )
}

export { Badge, badgeVariants }
