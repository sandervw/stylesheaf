"use client";

/** Every motion on trial, on two or three components each. */
import { useEffect, useState, type ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../../../registry/wacky-pomo/base-ui/accordion.tsx";
import { Alert, AlertDescription, AlertTitle } from "../../../../registry/wacky-pomo/base-ui/alert.tsx";
import { Badge } from "../../../../registry/wacky-pomo/base-ui/badge.tsx";
import { Board } from "../../../../registry/wacky-pomo/base-ui/board.tsx";
import { Button } from "../../../../registry/wacky-pomo/base-ui/button.tsx";
import { Checkbox } from "../../../../registry/wacky-pomo/base-ui/checkbox.tsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../registry/wacky-pomo/base-ui/dialog.tsx";
import { Input } from "../../../../registry/wacky-pomo/base-ui/input.tsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../registry/wacky-pomo/base-ui/select.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/wacky-pomo/base-ui/tabs.tsx";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../../registry/wacky-pomo/base-ui/tooltip.tsx";
import "./motion.css";

const FEELS = ["springy", "choppy"] as const;
type Feel = (typeof FEELS)[number];

const OPTIONS = [
  { label: "Painting", value: "painting" },
  { label: "Building", value: "building" },
  { label: "Stamping", value: "stamping" },
];

/** Switches every motion between springy and choppy timing. */
function FeelToggle() {
  const [feel, setFeel] = useState<Feel>("springy");
  useEffect(() => {
    document.documentElement.dataset.wpFeel = feel;
    return () => { delete document.documentElement.dataset.wpFeel; };
  }, [feel]);
  return (
    <div role="group" aria-label="Motion feel" className="fixed right-5 bottom-5 isolate z-40 flex items-center gap-4 px-6 py-3">
      <Board className="text-wp-night" />
      <span className="wp-label text-xl text-wp-white">Feel</span>
      {FEELS.map((option) => (
        <Button key={option} size="sm" variant={feel === option ? "default" : "outline"} aria-pressed={feel === option} onClick={() => setFeel(option)} className="capitalize">
          {option}
        </Button>
      ))}
    </div>
  );
}

/** Shows its content again, so a motion on arrival can replay. */
function Replay({ children }: { children: ReactNode }) {
  const [round, setRound] = useState(0);
  return (
    <div className="grid justify-items-start gap-3">
      <div key={round}>{children}</div>
      <Button variant="ghost" size="xs" onClick={() => setRound(round + 1)}>Show again</Button>
    </div>
  );
}

/** One component wearing one motion, with how to set it off. */
function Trial({ name, how, children }: { name: string; how: string; children: ReactNode }) {
  return (
    <div className="relative isolate grid content-start gap-3 px-6 pt-4 pb-6">
      <Board className="text-wp-white" />
      <p className="wp-text text-base text-wp-navy"><b>{name}</b> · {how}</p>
      {children}
    </div>
  );
}

/** One motion's row of trials. */
function Motion({ name, source, motion, children }: { name: string; source: string; motion: string; children: ReactNode }) {
  return (
    <section aria-label={name} className={`grid gap-4 md:grid-cols-[12rem_minmax(0,1fr)] ${motion}`}>
      <div className="grid content-start gap-1">
        <h3 className="w-fit -rotate-3 wp-display text-[40px]">{name}</h3>
        <p className="wp-text text-base text-wp-night">{source}</p>
      </div>
      <div className="flex flex-wrap items-start gap-5">{children}</div>
    </section>
  );
}

/** Three tabs, for the motions a tab can wear. */
function TrialTabs() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="examples">Examples</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">This is the overview tab.</TabsContent>
      <TabsContent value="details">Each tab holds its own panel.</TabsContent>
      <TabsContent value="examples">Tabs, cards and forms, together.</TabsContent>
    </Tabs>
  );
}

/** Two closed questions, for the motions an accordion can wear. */
function TrialAccordion() {
  return (
    <Accordion>
      <AccordionItem value="what">
        <AccordionTrigger>What is Wacky Pomo?</AccordionTrigger>
        <AccordionContent>A React component library for building fun, modern interfaces.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="install">
        <AccordionTrigger>How do I install it?</AccordionTrigger>
        <AccordionContent>One shadcn command per component.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

/** Two labelled checkboxes. */
function TrialCheckboxes() {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 wp-text text-base font-medium text-wp-navy">
      <label className="flex items-center gap-3"><Checkbox /> I agree</label>
      <label className="flex items-center gap-3"><Checkbox /> Send updates</label>
    </div>
  );
}

/** Three badges. */
function TrialBadges() {
  return (
    <div className="flex gap-4">
      <Badge>New</Badge>
      <Badge variant="secondary">Beta</Badge>
      <Badge variant="outline">Pro</Badge>
    </div>
  );
}

/** A button with a tooltip that wears `motion`. */
function TrialTooltip({ motion }: { motion: string }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>Hover me</TooltipTrigger>
      <TooltipContent side="right" className={motion}>A helpful tip.</TooltipContent>
    </Tooltip>
  );
}

/** The motion lab: six motions, a feel switch, and replay buttons. */
export function MotionLab() {
  return (
    <TooltipProvider>
      <section aria-labelledby="motion-lab" className="mx-auto grid w-full max-w-[1152px] gap-12 px-6 pt-14 pb-32">
        <div className="grid gap-2">
          <h2 id="motion-lab" className="w-fit -rotate-2 wp-display text-[58px]">Motion on trial</h2>
          <p className="wp-text text-xl text-wp-night">Each motion on two or three components. Keep the ones you like; switch the feel bottom right.</p>
        </div>
        <Motion name="Lean" source="The activity centre's leaning walls." motion="try-lean">
          <Trial name="Button" how="hover"><Button className="w-fit">Primary</Button></Trial>
          <Trial name="Badge" how="hover"><TrialBadges /></Trial>
          <Trial name="Input" how="click in"><Input placeholder="Your name" /></Trial>
        </Motion>
        <Motion name="Squash" source="Squeeze bottles, pressed flat." motion="try-squash">
          <Trial name="Button" how="press and hold"><Button className="w-fit">Primary</Button></Trial>
          <Trial name="Checkbox" how="press and hold"><TrialCheckboxes /></Trial>
          <Trial name="Tabs" how="press a tab"><TrialTabs /></Trial>
        </Motion>
        <Motion name="Bop" source="Bop It: a punch in, with a twist." motion="try-bop">
          <Trial name="Checkbox" how="tick"><TrialCheckboxes /></Trial>
          <Trial name="Tooltip" how="hover"><TrialTooltip motion="try-bop" /></Trial>
          <Trial name="Badge" how="show again"><Replay><TrialBadges /></Replay></Trial>
        </Motion>
        <Motion name="Unroll" source="Bubble Tape, pulled down." motion="try-unroll">
          <Trial name="Accordion" how="open a question"><TrialAccordion /></Trial>
          <Trial name="Select" how="open">
            <Select items={OPTIONS}>
              <SelectTrigger aria-label="Select"><SelectValue placeholder="Choose an option" /></SelectTrigger>
              <SelectContent className="try-unroll">
                {OPTIONS.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </Trial>
          <Trial name="Tabs" how="switch tabs"><TrialTabs /></Trial>
        </Motion>
        <Motion name="Swing" source="A channel logo swinging on, then settling." motion="try-swing">
          <Trial name="Dialog" how="open">
            <Dialog>
              <DialogTrigger render={<Button variant="outline" size="sm" className="w-fit" />}>Open dialog</DialogTrigger>
              <DialogContent className="try-swing">
                <DialogHeader>
                  <DialogTitle>Dialog</DialogTitle>
                  <DialogDescription>This is a modal dialog.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button variant="ghost" size="sm" />}>Cancel</DialogClose>
                  <DialogClose render={<Button size="sm" />}>Confirm</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Trial>
          <Trial name="Alert" how="show again">
            <Replay>
              <Alert>
                <AlertTitle>Alert</AlertTitle>
                <AlertDescription>A helpful message.</AlertDescription>
              </Alert>
            </Replay>
          </Trial>
          <Trial name="Tooltip" how="hover"><TrialTooltip motion="try-swing" /></Trial>
        </Motion>
        <Motion name="Hop" source="A game show pick, jumping to its spot." motion="try-hop">
          <Trial name="Tabs" how="switch tabs"><TrialTabs /></Trial>
          <Trial name="Checkbox" how="tick"><TrialCheckboxes /></Trial>
          <Trial name="Accordion" how="open a question"><TrialAccordion /></Trial>
        </Motion>
      </section>
      <FeelToggle />
    </TooltipProvider>
  );
}
