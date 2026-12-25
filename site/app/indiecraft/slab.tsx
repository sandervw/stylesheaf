import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Clay } from "../../../registry/indiecraft/base-ui/clay.tsx";
import { cn as classNames } from "../../lib/class-names.ts";
import slabPicture from "./slab.webp";
import styles from "./slab.module.css";

const SLAB = "ic-ground ic-ink relative isolate min-w-0 rounded-[40px] px-7 py-10 sm:px-12";

/** A slab of white clay that holds part of a page. */
export function Slab({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className={classNames(SLAB, className)} {...props}>
      <Clay size="lg" />
      {children}
    </div>
  );
}

/** A slab of any height, tiled from a picture of the clay. */
export function TallSlab({ children }: { children: ReactNode }) {
  return (
    <div className={SLAB} style={{ "--slab": `url(${slabPicture.src})` } as CSSProperties}>
      <Clay size="lg" className={styles.tall} />
      {children}
    </div>
  );
}
