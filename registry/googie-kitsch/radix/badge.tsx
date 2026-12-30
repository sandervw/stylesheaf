import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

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

/** A zigzag seal; `asChild` renders the child element instead. */
function Badge({
  className,
  variant,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const painted = variant ?? "default"
  const ink = INKS[painted]
  const Component = asChild ? Slot.Root : "span"
  return (
    <Component
      data-slot="badge"
      data-variant={painted}
      className={classNames(badgeVariants({ variant }), className)}
      {...props}
    >
      {ink && <Cutout shape="seal" className={classNames("gk-ratchet", ink)} style={turnFor(children)} />}
      <Slot.Slottable child={children}>{(words) => <span className="-rotate-4">{words}</span>}</Slot.Slottable>
    </Component>
  )
}

export { Badge, badgeVariants }
