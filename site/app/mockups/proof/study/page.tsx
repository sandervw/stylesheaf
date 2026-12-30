/** Proof study: the form crop of proof-page.jpg, at its pixel size. */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Badge } from "../../../../../registry/proof/base-ui/badge.tsx";
import { Checkbox } from "../../../../../registry/proof/base-ui/checkbox.tsx";
import { Input } from "../../../../../registry/proof/base-ui/input.tsx";
import { Textarea } from "../../../../../registry/proof/base-ui/textarea.tsx";

export const metadata: Metadata = { title: "Proof study", robots: { index: false, follow: false } };

const FIELD = "text-[17.5px] tracking-[0.035em] [&>*]:[word-spacing:0.14em] [&>*]:pr-0 [&>*]:uppercase";

/** A label whose text sits on a given baseline. */
function Label({ left, baseline, children }: { left: number; baseline: number; children: ReactNode }) {
  return (
    <span className="pf-label absolute text-[17.5px] leading-5 whitespace-nowrap" style={{ left, top: baseline - 18 }}>
      {children}
    </span>
  );
}

/** The study page. */
export default function Study() {
  return (
    <main className="pf-paper min-h-screen p-10">
      <div data-study className="pf-type relative h-[399px] w-[461px] overflow-hidden bg-pf-paper [will-change:transform]">
        <span className="pf-frame pf-crop absolute! top-[21px] left-[-40px] h-[500px] w-[446px]" />
        <span className="absolute top-0 left-[434px] h-full w-[2px] bg-pf-ink" />
        <span className="absolute top-[274px] left-[400px] h-12 w-3 bg-pf-paper" />
        <Label left={-21} baseline={8}>Form</Label>
        <Label left={-1} baseline={48}>Title *</Label>
        <Input defaultValue="My project" className={`absolute! top-[57px] left-[1px] h-[40px] w-[387px] font-[730] ${FIELD} [&>*]:-mt-[2px] [&>*]:pl-[17px] text-[18.8px] tracking-[0.045em]`} />
        <Label left={-1} baseline={125}>Notes</Label>
        <Textarea defaultValue="A few notes here." className={`absolute! top-[135px] left-[1px] h-[74px] min-h-0 w-[387px] font-[655] ${FIELD} [&>*]:pl-[13px] [&>*]:pt-[9px]`} />
        <Checkbox defaultChecked aria-label="Enable sync" className="absolute! top-[226px] left-0" />
        <Label left={40} baseline={246}>Enable sync</Label>
        <Checkbox aria-label="Public" className="absolute! top-[227px] left-[216px]" />
        <Label left={258} baseline={246}>Public</Label>
        <Label left={-3} baseline={279}>Theme</Label>
        <span className="pf-frame pf-label absolute! top-[289px] left-[-1px] flex h-[41px] w-[284px] items-center justify-between pr-2.5 pb-0.5 pl-[17px] text-[17.5px]">
          <span className="pf-mark-brackets ml-0.5 flex items-center">Dark</span>
          <span className="pf-icon-triangle size-[19px] translate-y-px" />
        </span>
        <span className="pf-mark-arrow absolute top-[293px] left-[287px]" />
        <span className="text-pf-mark/93 absolute top-[272px] left-[332px] -rotate-12 font-pf-hand text-[19px] leading-[25px] uppercase [word-spacing:0]">
          show
          <br />
          selection.
        </span>
        <Label left={0} baseline={355}>Tags</Label>
        <Badge variant="outline" className="absolute! top-[364px] left-[1px] w-[94px] text-[17.5px]">React</Badge>
        <Badge variant="outline" className="absolute! top-[364px] left-[110px] w-[54px] text-[17.5px]">UI</Badge>
        <Badge variant="outline" className="absolute! top-[364px] left-[179px] w-[114px] text-[17.5px]">Library</Badge>
      </div>
    </main>
  );
}
