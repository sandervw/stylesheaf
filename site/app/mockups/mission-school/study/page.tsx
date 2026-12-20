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
    <div className="ms-scrap ms-paper-bone relative h-[570px] w-[512px] font-ms-type text-ms-ink [--ms-depth:0px]" data-study>
      <section className="ms-scrap ms-paper-bone absolute top-[70px] left-[40px] grid h-[460px] w-[420px] content-start px-[40px] pt-[20px] [--ms-depth:12px]">
        <h2 className="text-[28px] leading-[34px] font-bold">Form</h2>
        <p className="text-[16px] leading-[24px]">A short form with common fields.</p>
        <label className="mt-[6px] grid gap-[4px] text-[18px]">
          Name
          <Input defaultValue="Alex" className="h-[36px] text-[19px] md:text-[19px]" />
        </label>
        <label className="mt-[12px] grid gap-[4px] text-[18px]">
          Message
          <Textarea defaultValue="Hello!" className="h-[74px] min-h-0 text-[19px] md:text-[19px]" />
        </label>
        <div className="mt-[16px] flex items-center gap-[56px] text-[17px]">
          <label className="flex items-center gap-[14px]">
            <Checkbox defaultChecked className="size-[26px]" /> Subscribe
          </label>
          <label className="flex items-center gap-[14px]">
            <Checkbox className="size-[26px]" /> I agree
          </label>
        </div>
        <p className="mt-[10px] text-[18px]">Role</p>
        <Select items={ROLES} defaultValue="editor">
          <SelectTrigger aria-label="Role" className="mt-[4px] h-[38px] w-full text-[19px] [&_.ms-icon-chevron]:size-5">
            <SelectValue />
          </SelectTrigger>
        </Select>
        <p className="mt-[14px] text-[18px]">Badges</p>
        <div className="mt-[6px] flex gap-[12px]">
          <Badge variant="secondary" className="h-[34px] px-[18px] text-[16px]">New</Badge>
          <Badge className="h-[34px] px-[18px] text-[16px]" style={{ ["--ms-paper" as string]: "var(--color-ms-kraft)" }}>Beta</Badge>
          <Badge className="h-[34px] px-[18px] text-[16px]">v1.0</Badge>
        </div>
      </section>
    </div>
  );
}
