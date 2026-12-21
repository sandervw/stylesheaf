/** Proof study: the form crop of proof-page.jpg, at its pixel size. */
import type { Metadata } from "next";
import { Badge } from "../../../../../registry/proof/base-ui/badge.tsx";
import { Checkbox } from "../../../../../registry/proof/base-ui/checkbox.tsx";
import { Input } from "../../../../../registry/proof/base-ui/input.tsx";
import { Textarea } from "../../../../../registry/proof/base-ui/textarea.tsx";

export const metadata: Metadata = { title: "Proof study", robots: { index: false, follow: false } };

const LABEL = "pf-label absolute left-0 text-[15px]";

/** The study page. */
export default function Study() {
  return (
    <main className="pf-paper min-h-screen p-10">
      <div data-study className="pf-type relative h-[399px] w-[461px] overflow-hidden bg-pf-paper">
        <span className="pf-frame absolute top-[-40px] left-[-40px] h-[500px] w-[452px]" />
        <span className={`${LABEL} top-[32px]`}>Title *</span>
        <Input defaultValue="My project" className="absolute! top-[58px] left-0 h-[39px] w-[385px] font-bold uppercase" />
        <span className={`${LABEL} top-[110px]`}>Notes</span>
        <Textarea defaultValue="A few notes here." className="absolute! top-[136px] left-0 min-h-0 h-[69px] w-[385px] font-bold uppercase" />
        <label className="pf-label absolute top-[229px] left-0 flex items-center gap-3 text-[16px]">
          <Checkbox defaultChecked /> Enable sync
        </label>
        <label className="pf-label absolute top-[229px] left-[218px] flex items-center gap-3 text-[16px]">
          <Checkbox /> Public
        </label>
        <span className={`${LABEL} top-[264px]`}>Theme</span>
        <span className="pf-frame pf-label absolute top-[292px] left-0 flex h-[38px] w-[283px] items-center justify-between px-3 text-[16px]">
          <span className="pf-mark-brackets flex items-center">Dark</span>
          <span className="pf-icon-triangle size-4" />
        </span>
        <span className="pf-pencil font-pf-hand absolute top-[282px] left-[318px] -rotate-6 text-[26px] leading-tight">show
          <br />
          selection.
        </span>
        <span className={`${LABEL} top-[340px]`}>Tags</span>
        <div className="absolute top-[366px] left-0 flex gap-4">
          <Badge variant="outline" className="h-[28px] px-4 text-[15px]">React</Badge>
          <Badge variant="outline" className="h-[28px] px-4 text-[15px]">UI</Badge>
          <Badge variant="outline" className="h-[28px] px-4 text-[15px]">Library</Badge>
        </div>
      </div>
    </main>
  );
}
