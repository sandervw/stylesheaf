"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"
import { Button } from "./button"
import { Cutout } from "./cutout"
import { Lettering } from "./lettering"

/** A dialog: a turquoise sign over a starry board. */
function Dialog({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

/** Opens the dialog. */
function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

/** Renders the dialog at the end of the page. */
function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

/** Closes the dialog. */
function DialogClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

/** The rest of the page, gone dark. */
function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={classNames("fixed inset-0 isolate z-50 bg-gk-ground/85", className)}
      {...props}
    />
  )
}

/** The dialog's sign. */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={classNames(
          "gk-sequence fixed top-1/2 left-1/2 isolate z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-5 px-14 pt-16 pb-5 gk-text text-lg text-gk-ink outline-none sm:max-w-2xl sm:px-20 sm:pt-20",
          className
        )}
        {...props}
      >
        <Cutout shape="slab" sky className="[--gk-burst-size:6.5rem]" />
        <Cutout shape="cloud" className="top-[-3%] right-[9%] bottom-[13%] left-[5%] text-gk-turquoise" />
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close data-slot="dialog-close" asChild>
            <Button variant="ghost" className="absolute top-[7%] right-[5%] text-gk-edge" size="icon-sm">
              <span aria-hidden className="gk-cross" />
              <span className="sr-only">Close</span>
            </Button>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

/** The dialog's title and description. */
function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={classNames("flex flex-col gap-3", className)}
      {...props}
    />
  )
}

/** The dialog's actions. */
function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={classNames(
        "flex flex-wrap items-center gap-5 [&_.gk-backdrop]:hidden",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

/** The dialog's heading. */
function DialogTitle({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={classNames("pb-2 text-5xl leading-none sm:text-[60px]", className)}
      {...props}
    >
      <Lettering underlined>{children}</Lettering>
    </DialogPrimitive.Title>
  )
}

/** The dialog's message. */
function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={classNames(
        "text-xl leading-snug *:[a]:gk-link *:[a]:focus-visible:gk-box-ring",
        className
      )}
      {...props}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
