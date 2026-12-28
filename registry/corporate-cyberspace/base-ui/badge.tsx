import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"

/** The shape every glass badge shares. */
const BEAD = "cc-bead h-13 px-7 pb-1 cc-text text-base"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap focus-visible:cc-ring [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: `${BEAD} cc-glass-lime`,
        secondary: `${BEAD} cc-glass-pink`,
        destructive: "cc-board min-h-9 px-3.5 cc-lamp text-xl",
        outline: `${BEAD} cc-glass-violet`,
        ghost: "cc-text text-base",
        link: "cc-text text-base cc-link",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A glass bead, or warning lamps; `render` swaps the element. */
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
