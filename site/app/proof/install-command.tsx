"use client";
import { Button } from "../../../registry/proof/base-ui/button.tsx";
import { useCopy } from "../../lib/use-copy.ts";

/** The install command in an inked frame, with its copy control. */
export function InstallCommand({ command }: { command: string }) {
  const { isCopied, copy } = useCopy(command);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="lg" onClick={copy} aria-live="polite">
        {isCopied ? "Copied" : "Copy"}
      </Button>
      <code className="pf-frame flex min-h-14 min-w-0 items-center px-6 py-2 wrap-anywhere sm:text-lg">{command}</code>
    </div>
  );
}
