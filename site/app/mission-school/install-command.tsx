"use client";
import { useState } from "react";
import { Button } from "../../../registry/mission-school/base-ui/button.tsx";

/** The install command on a slip of paper, with its copy control. */
export function InstallCommand({ command }: { command: string }) {
  const [isCopied, setIsCopied] = useState(false);

  /** Puts the command on the clipboard, then says so. */
  async function copy() {
    await navigator.clipboard.writeText(command);
    setIsCopied(true);
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <code className="ms-scrap ms-paper-page relative min-w-0 px-5 py-3 font-ms-type wrap-anywhere [--ms-depth:4px]">{command}</code>
      <Button onClick={copy} aria-live="polite">
        {isCopied ? "Copied" : "Copy"}
      </Button>
    </div>
  );
}
