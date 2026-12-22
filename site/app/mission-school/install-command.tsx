"use client";
import { Button } from "../../../registry/mission-school/base-ui/button.tsx";
import { useCopy } from "../../lib/use-copy.ts";

/** One base's install command on paper, with its copy control. */
export function InstallCommand({ baseName, command }: { baseName: string; command: string }) {
  const { isCopied, copy } = useCopy(command);
  return (
    <div role="group" aria-label={baseName} className="grid justify-items-start gap-3">
      <div className="flex items-center gap-4">
        <span className="font-bold">{baseName}</span>
        <Button size="sm" className="ms-tear-3" onClick={copy} aria-live="polite">
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
      <code className="ms-scrap ms-paper-page relative min-w-0 px-5 py-3 font-ms-type wrap-anywhere [--ms-depth:4px]">{command}</code>
    </div>
  );
}
