import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"

const badgeVariants = cva(
  "ms-scrap ms-round ms-tear-3 [--ms-depth:5px] ms-focus relative inline-flex h-7 w-fit shrink-0 items-center justify-center gap-1 px-3.5 font-ms-type text-sm whitespace-nowrap text-ms-ink [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "ms-paper-red",
        secondary: "ms-paper-teal",
        destructive: "ms-paper-ink text-ms-bone",
        outline: "ms-paper-bone",
        ghost: "ms-paper-none",
        link: "ms-paper-none ms-mark-underline [--ms-underline-place:calc(50%+0.7em)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

/** A small torn-paper label; `render` swaps the element. */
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
