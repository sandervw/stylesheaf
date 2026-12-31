"use client";
import { Button } from "../../../registry/googie-kitsch/base-ui/button.tsx";
import { useCopy } from "../../lib/use-copy.ts";

/** One base's install command, with its copy control. */
export function InstallCommand({ baseName, command }: { baseName: string; command: string }) {
  const { isCopied, copy } = useCopy(command);
  return (
    <div role="group" aria-label={baseName} className="grid min-w-0 justify-items-start gap-3">
      <div className="flex items-center gap-5">
        <span className="gk-text text-xl">{baseName}</span>
        <Button size="xs" variant="secondary" onClick={copy} aria-live="polite">
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
      <code className="w-full border-[2.5px] border-gk-edge bg-gk-sky px-5 py-3 text-base wrap-anywhere">{command}</code>
    </div>
  );
}
