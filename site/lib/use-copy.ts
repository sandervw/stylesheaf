import { useState } from "react";

/** Copies text to the clipboard, and says once it has. */
export function useCopy(text: string) {
  const [isCopied, setIsCopied] = useState(false);

  /** Puts the text on the clipboard, then says so. */
  async function copy() {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
  }

  return { isCopied, copy };
}
