"use client"

import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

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

/** A small round lump of clay; `render` swaps the element. */
function Badge({
  className,
  variant,
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  const kind = variant ?? "default"
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: classNames(badgeVariants({ variant }), className),
        children: (
          <>
            <Clay tone={TONES[kind]} size="sm" className={kind === "link" ? "ic-bare" : undefined} />
            {children}
          </>
        ),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant: kind,
    },
  })
}

export { Badge, badgeVariants }
