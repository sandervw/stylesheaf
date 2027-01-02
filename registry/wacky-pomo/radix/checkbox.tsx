"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn as classNames } from "@/lib/utils"

/** A white square; checked, periwinkle with a white tick. */
function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={classNames(
        "peer group/check relative grid size-6 shrink-0 cursor-pointer place-items-center rounded-[5px] border-2 border-wp-navy bg-wp-white text-wp-white focus-visible:wp-box-ring aria-checked:border-wp-periwinkle aria-checked:bg-wp-periwinkle aria-invalid:border-wp-hot data-disabled:wp-dim",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="grid size-full place-items-center">
        <svg aria-hidden viewBox="0 0 24 24" className="hidden size-4.5 group-aria-[checked=true]/check:block">
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span aria-hidden className="hidden h-[3px] w-3.5 rounded-full bg-current group-aria-[checked=mixed]/check:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
