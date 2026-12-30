import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"
import { Cutout, turnFor } from "./cutout"

/** The size every zigzag seal shares. */
const SEAL = "h-20 min-w-20 px-5 text-[23px] text-gk-ink"

const badgeVariants = cva(
  "relative isolate inline-flex w-fit shrink-0 items-center justify-center gap-1.5 gk-text whitespace-nowrap focus-visible:gk-ring [&>span>svg]:pointer-events-none [&>span:not(.gk-cut)>svg]:size-3!",
  {
    variants: {
      variant: {
        default: SEAL,
        secondary: SEAL,
        destructive: SEAL,
        outline: SEAL,
        ghost: "text-lg",
        link: "gk-link text-lg focus-visible:gk-box-ring",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type Variant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>

/** Each seal's ink; variants without one have no seal. */
const INKS: Partial<Record<Variant, string>> = {
  default: "text-gk-coral",
  secondary: "text-gk-turquoise",
  outline: "text-gk-paper",
  destructive: "text-gk-mustard",
}

/** A zigzag seal; `render` swaps the element. */
function Badge({
  className,
  variant = "default",
  render,
  children,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  const ink = INKS[variant ?? "default"]
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: classNames(badgeVariants({ variant }), className),
        children: (
          <>
            {ink && <Cutout shape="seal" className={classNames("gk-ratchet", ink)} style={turnFor(children)} />}
            <span className="-rotate-4">{children}</span>
          </>
        ),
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
