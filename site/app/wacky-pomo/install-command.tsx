"use client";
import { Board } from "../../../registry/wacky-pomo/base-ui/board.tsx";
import { Button } from "../../../registry/wacky-pomo/base-ui/button.tsx";
import { useCopy } from "../../lib/use-copy.ts";

/** One base's install command, with its copy control. */
export function InstallCommand({ baseName, command }: { baseName: string; command: string }) {
  const { isCopied, copy } = useCopy(command);
  return (
    <div role="group" aria-label={baseName} className="grid min-w-0 justify-items-start gap-3">
      <div className="flex items-center gap-5">
        <span className="wp-label text-2xl text-wp-navy">{baseName}</span>
        <Button size="xs" variant="secondary" onClick={copy} aria-live="polite">
          {isCopied ? "Copied" : "Copy"}
        </Button>
      </div>
      <code className="relative isolate w-full px-5 py-3 font-[family-name:var(--font-wp-code)] text-base text-wp-white wrap-anywhere">
        <Board outline="M0 8L99.5 0 100 90 0.5 100Z" className="text-wp-night" />
        {command}
      </code>
    </div>
  );
}
