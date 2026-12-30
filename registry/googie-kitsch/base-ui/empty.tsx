import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"
import { Lettering } from "./lettering"

/** An empty state: a centred note where content will appear. */
function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={classNames(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-5 p-8 text-center gk-text text-base text-balance text-gk-paper",
        className
      )}
      {...props}
    />
  )
}

/** The empty state's picture, title, and description. */
function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={classNames("flex max-w-lg flex-col items-center gap-2", className)}
      {...props}
    />
  )
}

const emptyMediaVariants = cva("mb-2 flex shrink-0 items-center justify-center", {
  variants: {
    variant: {
      default: "w-28",
      icon: "size-14 border-[2.5px] border-gk-edge bg-gk-turquoise text-gk-ink [&_svg:not([class*='size-'])]:size-6",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

/** The empty state's picture: an emblem, an icon, or any image. */
function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={classNames(emptyMediaVariants({ variant }), className)}
      {...props}
    />
  )
}

/** The empty state's heading. */
function EmptyTitle({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={classNames("text-5xl leading-tight [&_.gk-name]:justify-center [--gk-block-ink:var(--color-gk-coral)]", className)}
      {...props}
    >
      <Lettering>{children}</Lettering>
    </div>
  )
}

/** What belongs here, and how to add it. */
function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={classNames(
        "text-lg leading-snug [&>a]:gk-link [&>a]:focus-visible:gk-box-ring",
        className
      )}
      {...props}
    />
  )
}

/** Actions below the empty state's text. */
function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={classNames(
        "flex w-full max-w-lg min-w-0 flex-col items-center gap-4 text-balance",
        className
      )}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}
