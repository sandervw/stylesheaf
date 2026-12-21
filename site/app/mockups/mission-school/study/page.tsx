/** Close-match study: the Form card from cutout-marks.jpg, at its pixel size. */
import type { Metadata } from "next";
import { Badge } from "../../../../../registry/mission-school/base-ui/badge.tsx";
import { Checkbox } from "../../../../../registry/mission-school/base-ui/checkbox.tsx";
import { Input } from "../../../../../registry/mission-school/base-ui/input.tsx";
import { Select, SelectTrigger, SelectValue } from "../../../../../registry/mission-school/base-ui/select.tsx";
import { Textarea } from "../../../../../registry/mission-school/base-ui/textarea.tsx";

export const metadata: Metadata = { title: "Mission School study", robots: { index: false, follow: false } };

const ROLES = [{ value: "editor", label: "Editor" }];

/** The study page. */
export default function Study() {
  return (
    <div className="ms-table relative h-[570px] w-[512px] overflow-hidden font-ms-type text-ms-ink" data-study>
      <div className="ms-scrap ms-paper-bone absolute -top-[60px] -left-[60px] h-[700px] w-[560px] [--ms-depth:12px]">
        <div className="ms-scrap ms-paper-kraft absolute top-[20px] -left-[60px] h-[66px] w-[166px] [--ms-depth:6px] [--ms-lift:9px]" />
        <div className="ms-scrap ms-paper-red absolute top-[20px] left-[130px] h-[66px] w-[206px] [--ms-depth:6px] [--ms-lift:9px]" />
        <div className="ms-scrap ms-paper-bone absolute top-[20px] left-[352px] h-[66px] w-[162px] [--ms-depth:6px] [--ms-lift:9px]" />
        <div className="ms-scrap ms-paper-kraft absolute top-[115px] -left-[60px] h-[206px] w-[160px]" />
        <div className="ms-scrap ms-paper-red absolute top-[370px] -left-[60px] h-[140px] w-[166px]" />
        <section className="ms-scrap ms-paper-bone absolute top-[112px] left-[110px] h-[462px] w-[416px] text-[18px] leading-[24px] [&>*]:absolute">
          <h2 className="top-[14px] left-[42px] text-[29px] leading-[34px] font-bold">Form</h2>
          <p className="top-[52px] left-[43px] text-[17px] whitespace-nowrap">A short form with common fields.</p>
          <label htmlFor="name" className="top-[82px] left-[43px]">Name</label>
          <Input id="name" defaultValue="Alex" className="top-[108px] left-[42px] h-[37px] w-[340px] text-[19px] md:text-[19px]" />
          <label htmlFor="message" className="top-[154px] left-[43px]">Message</label>
          <Textarea id="message" defaultValue="Hello!" className="top-[178px] left-[42px] h-[77px] min-h-0 w-[347px] text-[19px] md:text-[19px]" />
          <Checkbox id="subscribe" defaultChecked className="top-[270px] left-[45px] size-[29px]" />
          <label htmlFor="subscribe" className="top-[274px] left-[90px]">Subscribe</label>
          <Checkbox id="agree" className="top-[270px] left-[232px] size-[28px]" />
          <label htmlFor="agree" className="top-[274px] left-[277px]">I agree</label>
          <p className="top-[305px] left-[41px]">Role</p>
          <Select items={ROLES} defaultValue="editor">
            <SelectTrigger aria-label="Role" className="top-[331px] left-[42px] h-[40px] w-[344px] text-[19px] [&_.ms-icon-chevron]:size-5">
              <SelectValue />
            </SelectTrigger>
          </Select>
          <p className="top-[377px] left-[39px]">Badges</p>
          <Badge variant="secondary" className="top-[404px] left-[37px] h-[36px] w-[66px] text-[18px]">New</Badge>
          <Badge className="top-[403px] left-[112px] h-[37px] w-[75px] text-[18px]" style={{ ["--ms-paper" as string]: "var(--color-ms-kraft)" }}>Beta</Badge>
          <Badge className="top-[404px] left-[199px] h-[37px] w-[77px] text-[18px]">v1.0</Badge>
        </section>
      </div>
    </div>
  );
}
