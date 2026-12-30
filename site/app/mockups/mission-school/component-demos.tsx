/** One live example per Mission School component, keyed by catalog name. */
import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../registry/mission-school/base-ui/accordion.tsx";
import { Alert, AlertDescription, AlertTitle } from "../../../../registry/mission-school/base-ui/alert.tsx";
import { Badge } from "../../../../registry/mission-school/base-ui/badge.tsx";
import { Button } from "../../../../registry/mission-school/base-ui/button.tsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../registry/mission-school/base-ui/card.tsx";
import { Checkbox } from "../../../../registry/mission-school/base-ui/checkbox.tsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../registry/mission-school/base-ui/dialog.tsx";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../../../registry/mission-school/base-ui/empty.tsx";
import { Face, MOODS } from "../../../../registry/mission-school/base-ui/face.tsx";
import { Input } from "../../../../registry/mission-school/base-ui/input.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../registry/mission-school/base-ui/select.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/mission-school/base-ui/tabs.tsx";
import { Textarea } from "../../../../registry/mission-school/base-ui/textarea.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../../../registry/mission-school/base-ui/tooltip.tsx";

const ROLES = [
  { label: "Student", value: "student" },
  { label: "Teacher", value: "teacher" },
  { label: "Visitor", value: "visitor" },
];

const NOTE = "font-ms-hand text-lg text-ms-mark/93";
const SEEDS = ["ada", "bea", "cyril", "dot", "ezra", "flo"];

export const COMPONENT_DEMOS: Record<string, ReactNode> = {
  button: (
    <div className="flex flex-wrap items-center gap-4">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Link</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
  card: (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>A simple card</CardTitle>
        <CardDescription>A title, a line of text, and an action.</CardDescription>
      </CardHeader>
      <CardContent>Cards hold related content on one sheet of paper.</CardContent>
      <CardFooter>
        <Button size="sm">Learn more</Button>
      </CardFooter>
    </Card>
  ),
  input: (
    <div className="grid w-full max-w-sm gap-3">
      <label className="grid gap-1.5 text-sm">
        Name
        <Input placeholder="Your name" defaultValue="Ada" />
      </label>
      <label className="grid gap-1.5 text-sm">
        Email
        <Input aria-invalid defaultValue="ada@" />
        <span className={NOTE}>needs a full address</span>
      </label>
    </div>
  ),
  textarea: (
    <label className="grid w-full max-w-sm gap-1.5 text-sm">
      Message
      <Textarea placeholder="Write a short message..." />
    </label>
  ),
  checkbox: (
    <div className="flex flex-wrap gap-6 text-sm">
      <label className="flex items-center gap-2.5">
        <Checkbox defaultChecked /> I agree to the terms
      </label>
      <label className="flex items-center gap-2.5">
        <Checkbox /> Send me updates
      </label>
    </div>
  ),
  select: (
    <Select items={ROLES} defaultValue="teacher">
      <SelectTrigger aria-label="Role">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ROLES.map((role) => (
          <SelectItem key={role.value} value={role.value}>
            {role.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
  badge: (
    <div className="flex flex-wrap gap-3">
      <Badge>New</Badge>
      <Badge variant="secondary">Beta</Badge>
      <Badge variant="outline">Draft</Badge>
      <Badge variant="destructive">Late</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
  alert: (
    <div className="grid w-full max-w-lg gap-4">
      <Alert>
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>Pencil marks show what changed.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Something went wrong.</AlertTitle>
        <AlertDescription>Please check your input and <a href="#alert">try again</a>.</AlertDescription>
      </Alert>
      <Alert variant="destructive" character={<Face seed="ezra" mood="alarmed" />}>
        <AlertTitle>Oh no.</AlertTitle>
        <AlertDescription>The save did not go through.</AlertDescription>
      </Alert>
    </div>
  ),
  tabs: (
    <Tabs defaultValue="overview" className="max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="usage">Usage</TabsTrigger>
        <TabsTrigger value="api">API</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">An overview of the component.</TabsContent>
      <TabsContent value="usage">Import it, then drop it in.</TabsContent>
      <TabsContent value="api">Same props as shadcn.</TabsContent>
    </Tabs>
  ),
  accordion: (
    <Accordion defaultValue={["what"]} className="max-w-md">
      <AccordionItem value="what">
        <AccordionTrigger>What is Mission School?</AccordionTrigger>
        <AccordionContent>A React component library on torn paper.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="install">
        <AccordionTrigger>How do I install it?</AccordionTrigger>
        <AccordionContent>One shadcn command per component.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="theme">
        <AccordionTrigger>Can I change the colours?</AccordionTrigger>
        <AccordionContent>Mostly. Colours are theme variables, but link underlines stay red.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  dialog: (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Open dialog</DialogTrigger>
      <DialogContent character={<Face seed="cyril" pose="peek" />}>
        <DialogHeader>
          <DialogTitle>Confirm action?</DialogTitle>
          <DialogDescription>This will make a change.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Confirm</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  tooltip: (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
      <TooltipContent character={<Face seed="flo" mood="smug" />}>A helpful tip.</TooltipContent>
    </Tooltip>
  ),
  empty: (
    <Empty className="w-full max-w-lg">
      <EmptyHeader>
        <EmptyMedia>
          <Face seed="dot" />
        </EmptyMedia>
        <EmptyTitle>No homework yet</EmptyTitle>
        <EmptyDescription>Assignments you add will show up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Add an assignment</Button>
      </EmptyContent>
    </Empty>
  ),
  face: (
    <div className="grid w-full gap-6">
      <div className="grid w-full grid-cols-6 gap-4">
        {SEEDS.map((seed) => (
          <Face key={seed} seed={seed} />
        ))}
      </div>
      <div className="grid w-full grid-cols-5 gap-4">
        {MOODS.map((mood) => (
          <figure key={mood} className="grid justify-items-center gap-1">
            <Face seed="bea" mood={mood} />
            <figcaption className={NOTE}>{mood}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  ),
};
