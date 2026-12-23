import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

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

/** A small inked label; `render` swaps the element. */
function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: classNames(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
