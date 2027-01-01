/** Wacky Pomo's live examples, grouped as the picked image groups them. */
import type { ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../../../registry/wacky-pomo/base-ui/accordion.tsx";
import { Alert, AlertDescription, AlertTitle } from "../../../../registry/wacky-pomo/base-ui/alert.tsx";
import { Badge } from "../../../../registry/wacky-pomo/base-ui/badge.tsx";
import { Board } from "../../../../registry/wacky-pomo/base-ui/board.tsx";
import { Button } from "../../../../registry/wacky-pomo/base-ui/button.tsx";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../../../../registry/wacky-pomo/base-ui/card.tsx";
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
import { Textarea } from "../../../../registry/wacky-pomo/base-ui/textarea.tsx";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../../registry/wacky-pomo/base-ui/tooltip.tsx";

const OPTIONS = [
  { label: "Painting", value: "painting" },
  { label: "Building", value: "building" },
  { label: "Stamping", value: "stamping" },
];
const LABEL = "grid gap-0.5 wp-text text-base font-bold text-wp-navy";

/** A section heading, in chunky navy letters. */
function Heading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3 id={`${id}-heading`} className="-rotate-2 wp-display text-[40px]">
      {children}
    </h3>
  );
}

/** A painted board holding one group of examples. */
function Panel({ id, outline, paint, className, children }: { id: string; outline: string; paint: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`relative isolate grid content-start ${className ?? ""}`}>
      <Board outline={outline} className={paint} />
      {children}
    </section>
  );
}

/** The four button paints in a row. */
export function ButtonDemo() {
  return (
    <section id="button" aria-label="Button" className="flex flex-wrap items-center gap-6">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </section>
  );
}

/** A lilac card with a title and an action. */
export function CardDemo() {
  return (
    <section id="card" aria-label="Card">
      <Card className="ml-3">
        <CardHeader>
          <CardTitle>Card</CardTitle>
          <CardDescription>A simple card with a title and some content.</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button variant="outline" size="sm">Learn more</Button>
        </CardFooter>
      </Card>
    </section>
  );
}

/** Three badges on a mint strip. */
export function BadgeDemo() {
  return (
    <Panel id="badge" outline="M0.8 16L100 0 99 100 0 81Z" paint="text-wp-mint" className="grid-flow-col items-center justify-start gap-5 px-5 py-3">
      <Heading id="badge">Badges</Heading>
      <Badge>New</Badge>
      <Badge variant="secondary">Beta</Badge>
      <Badge variant="outline">Pro</Badge>
    </Panel>
  );
}

/** A yellow alert. */
export function AlertDemo() {
  return (
    <section id="alert" aria-label="Alert">
      <Alert>
        <AlertTitle>Alert</AlertTitle>
        <AlertDescription>This is a helpful alert message.</AlertDescription>
      </Alert>
    </section>
  );
}

/** Three tabs on a periwinkle board. */
export function TabsDemo() {
  return (
    <Panel id="tabs" outline="M3.2 8.7L100 0 96 93 0 100Z" paint="text-wp-haze" className="gap-3 px-7 pt-4 pb-7">
      <Heading id="tabs">Tabs</Heading>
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
    </Panel>
  );
}

/** Fields, checkboxes, and a select on a pink board. */
export function FormDemo() {
  return (
    <Panel id="input" outline="M6.7 2.7L100 0 92 96 0 100Z" paint="text-wp-blush" className="gap-2 pt-3 pr-10 pb-6 pl-9">
      <Heading id="input">Form</Heading>
      <label className={LABEL}>
        Name
        <Input placeholder="Your name" />
      </label>
      <label id="textarea" className={LABEL}>
        Message
        <Textarea placeholder="Write a short message..." />
      </label>
      <div id="checkbox" className="flex flex-wrap gap-x-7 gap-y-2 py-1 wp-text text-base font-medium text-wp-navy">
        <label className="flex items-center gap-3">
          <Checkbox defaultChecked /> I agree
        </label>
        <label className="flex items-center gap-3">
          <Checkbox /> Send updates
        </label>
      </div>
      <div id="select" className={LABEL}>
        Select
        <Select items={OPTIONS}>
          <SelectTrigger aria-label="Select">
            <SelectValue placeholder="Choose an option" />
          </SelectTrigger>
          <SelectContent>
            {OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button size="sm" className="mt-3 w-fit px-7">Submit</Button>
    </Panel>
  );
}

/** Three questions on a mint board. */
export function AccordionDemo() {
  return (
    <Panel id="accordion" outline="M3.2 6.7L100 0 96.5 99 0 100Z" paint="text-wp-mint" className="mr-6 gap-3 px-5 pt-3 pb-5">
      <Heading id="accordion">Accordion</Heading>
      <Accordion defaultValue={["what"]}>
        <AccordionItem value="what">
          <AccordionTrigger>What is Wacky Pomo?</AccordionTrigger>
          <AccordionContent>A React component library for building fun, modern interfaces.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="install">
          <AccordionTrigger>How do I install it?</AccordionTrigger>
          <AccordionContent>One shadcn command per component.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="customize">
          <AccordionTrigger>Can I customize it?</AccordionTrigger>
          <AccordionContent>Yes. Every colour is a theme variable.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </Panel>
  );
}

/** An info mark with its tooltip open. */
export function TooltipDemo() {
  return (
    <section id="tooltip" aria-labelledby="tooltip-heading" className="flex items-center gap-5 pb-4">
      <h3 id="tooltip-heading" className="relative isolate -rotate-2 px-4 py-2 wp-display text-[36px]">
        <Board outline="M0 9L98 0 100 90 1.5 100Z" className="text-wp-yellow" />
        Tooltip
      </h3>
      <TooltipProvider>
        <Tooltip defaultOpen>
          <TooltipTrigger
            aria-label="More about tooltips"
            className="grid size-8 cursor-pointer place-items-center rounded-full bg-wp-periwinkle wp-display text-xl text-wp-white focus-visible:wp-box-ring"
          >
            i
          </TooltipTrigger>
          <TooltipContent>This is a tooltip.</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </section>
  );
}

/** A button that opens the dialog, on a grey board. */
export function DialogDemo() {
  return (
    <Panel id="dialog" outline="M4 0L99.3 7.6 100 98 0 100Z" paint="text-wp-slate" className="items-center gap-4 px-14 py-10">
      <Heading id="dialog">Dialog</Heading>
      <Dialog>
        <DialogTrigger render={<Button variant="outline" size="sm" />}>Open dialog</DialogTrigger>
        <DialogContent>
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
    </Panel>
  );
}
