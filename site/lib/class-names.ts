/** shadcn's class-name helper, which registry components import from `@/lib/utils`. */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge class names, later Tailwind classes winning. */
function classNames(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export { classNames as cn };
