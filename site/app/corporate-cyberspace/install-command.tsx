"use client";
import { Button } from "../../../registry/corporate-cyberspace/base-ui/button.tsx";
import { useCopy } from "../../lib/use-copy.ts";

/** One base's install command on a black row, with its copy control. */
export function InstallCommand({ baseName, command }: { baseName: string; command: string }) {
  const { isCopied, copy } = useCopy(command);
  return (
    <div role="group" aria-label={baseName} className="grid justify-items-start gap-3">
      <div className="flex items-center gap-4">
        <span className="cc-label text-xl font-bold">{baseName}</span>
        <Button size="sm" onClick={copy} aria-live="polite">
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
      <code className="flex min-h-14 min-w-0 items-center cc-row px-5 py-3 font-cc-label text-lg normal-case wrap-anywhere">{command}</code>
    </div>
  );
}
