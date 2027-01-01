import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn as classNames } from "@/lib/utils"
import { Board } from "./board"
import { Lettering } from "./lettering"

/** An empty state: a mint board where content will appear. */
function Empty({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={classNames(
        "relative isolate flex min-w-0 flex-1 flex-col items-center justify-center gap-5 p-10 text-center wp-text text-lg font-medium text-balance text-wp-navy",
        className
      )}
      {...props}
    >
      <Board className="text-wp-mint" />
      {children}
    </div>
  )
}

/** The empty state's picture, title, and description. */
function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={classNames("flex max-w-lg flex-col items-center gap-2", className)} {...props} />
}

const emptyMediaVariants = cva("mb-2 flex shrink-0 items-center justify-center", {
  variants: {
    variant: {
      default: "w-24",
      icon: "size-14 rounded-full bg-wp-periwinkle text-wp-white [&_svg:not([class*='size-'])]:size-6",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

/** The empty state's picture: a porthole, an icon, or any image. */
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
    <div data-slot="empty-title" className={classNames("-rotate-2 wp-display text-4xl", className)} {...props}>
      <Lettering>{children}</Lettering>
    </div>
  )
}

/** What belongs here, and how to add it. */
function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="empty-description"
      className={classNames("text-lg leading-snug [&>a]:underline [&>a]:focus-visible:wp-box-ring", className)}
      {...props}
    />
  )
}

/** Actions below the empty state's text. */
function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={classNames("flex w-full max-w-lg min-w-0 flex-col items-center gap-4 text-balance", className)}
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
