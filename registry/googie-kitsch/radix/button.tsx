"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Cutout } from "./cutout"
import { Lettering } from "./lettering"

const buttonVariants = cva(
  "gk-strike relative isolate inline-flex max-w-full shrink-0 cursor-pointer items-center justify-center gap-[0.4em] text-left leading-none select-none [--gk-pivot:50%] focus-visible:gk-ring disabled:pointer-events-none disabled:gk-dim [&_svg]:pointer-events-none [&>:not(.gk-cut)>svg]:size-[0.8em] [&>svg]:size-[0.8em]",
  {
    variants: {
      variant: {
        default: "[--gk-pad:1.15em] hover:[--gk-edge:var(--color-gk-gold)]",
        secondary: "text-gk-edge [--gk-pad:1.1em] hover:[--gk-edge:var(--color-gk-gold)]",
        outline: "gk-text text-gk-ink [--gk-pad:1.1em] hover:[--gk-edge:var(--color-gk-gold)]",
        ghost: "gk-text [--gk-pad:0.8em] hover:text-gk-gold focus-visible:gk-box-ring",
        destructive: "gk-text text-gk-ink [--gk-pad:1.1em] hover:[--gk-edge:var(--color-gk-gold)]",
        link: "gk-text gk-link [--gk-pad:0.2em] focus-visible:gk-box-ring",
      },
      size: {
        default: "min-h-28 px-(--gk-pad) py-6 text-[42px] [--gk-burst-size:4rem]",
        xs: "min-h-10 px-(--gk-pad) py-2 text-[16px] [--gk-burst-size:1.4rem]",
        sm: "min-h-18 px-(--gk-pad) py-3 text-[27px] [--gk-burst-size:2.2rem]",
        lg: "min-h-36 px-(--gk-pad) py-8 text-[56px] [--gk-burst-size:5rem]",
        icon: "size-14 text-[22px] [--gk-burst-size:1.6rem]",
        "icon-xs": "size-8 text-[13px] [--gk-burst-size:1rem]",
        "icon-sm": "size-10 text-[17px] [--gk-burst-size:1.2rem]",
        "icon-lg": "size-20 text-[34px] [--gk-burst-size:2.4rem]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type Variant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>

/** The printed pieces behind each variant's words. */
const BACKS: Record<Variant, React.ReactNode> = {
  default: (
    <>
      <Cutout shape="board" sky className="gk-backdrop" />
      <Cutout shape="kidney" className="top-[2%] right-[-2.5%] bottom-0 left-[4%] text-gk-coral" />
    </>
  ),
  secondary: <Cutout shape="egg" className="text-gk-olive" />,
  outline: <Cutout shape="tilt" className="text-gk-paper" />,
  ghost: null,
  destructive: <Cutout shape="slab" className="text-gk-mustard" />,
  link: null,
}

/** The button's words, in the hand its variant is painted with. */
function Label({ variant, children }: { variant: Variant; children: React.ReactNode }) {
  if (variant === "default") {
    return <Lettering>{children}</Lettering>
  }
  if (variant === "secondary") {
    return <Lettering hand="brush" underlined>{children}</Lettering>
  }
  return <span className="contents text-[0.6em]">{children}</span>
}

/** A roadside sign to press: a coral shape over a starry board. */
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
  const painted = variant ?? "default"
  return (
    <Component
      data-slot="button"
      // Safari focuses a clicked button only when this is set.
      tabIndex={0}
      className={classNames(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {BACKS[painted]}
      <Slot.Slottable child={children}>{(words) => <Label variant={painted}>{words}</Label>}</Slot.Slottable>
    </Component>
  )
}

export { Button, buttonVariants }
