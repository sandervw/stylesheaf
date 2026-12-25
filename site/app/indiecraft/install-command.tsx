"use client";
import { Button } from "../../../registry/indiecraft/base-ui/button.tsx";
import { Clay } from "../../../registry/indiecraft/base-ui/clay.tsx";
import { useCopy } from "../../lib/use-copy.ts";

/** One base's install command in a hollow, with its copy control. */
export function InstallCommand({ baseName, command }: { baseName: string; command: string }) {
  const { isCopied, copy } = useCopy(command);
  return (
    <div role="group" aria-label={baseName} className="grid justify-items-start gap-4">
      <div className="flex items-center gap-4">
        <span className="text-xl">{baseName}</span>
        <Button size="sm" onClick={copy} aria-live="polite">
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
      <code className="ic-stamp relative isolate flex min-h-17 min-w-0 items-center rounded-[32px] px-8 py-6 text-lg leading-snug wrap-anywhere">
        <Clay size="sm" />
        <span aria-hidden className="ic-hollow inset-x-3.5 inset-y-3" />
        <span>{command}</span>
      </code>
    </div>
  );
}
