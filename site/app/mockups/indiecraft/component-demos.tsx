/** One live example per Indiecraft component, keyed by catalog name. */
import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../registry/indiecraft/base-ui/accordion.tsx";
import { Alert, AlertDescription, AlertTitle } from "../../../../registry/indiecraft/base-ui/alert.tsx";
import { Badge } from "../../../../registry/indiecraft/base-ui/badge.tsx";
import { Button } from "../../../../registry/indiecraft/base-ui/button.tsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../registry/indiecraft/base-ui/card.tsx";
import { Checkbox } from "../../../../registry/indiecraft/base-ui/checkbox.tsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../registry/indiecraft/base-ui/dialog.tsx";
import { Input } from "../../../../registry/indiecraft/base-ui/input.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../../../../registry/indiecraft/base-ui/select.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/indiecraft/base-ui/tabs.tsx";
import { Textarea } from "../../../../registry/indiecraft/base-ui/textarea.tsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../../../registry/indiecraft/base-ui/tooltip.tsx";

const ROLES = [
  { label: "Student", value: "student" },
  { label: "Teacher", value: "teacher" },
  { label: "Visitor", value: "visitor" },
];

const SIDES = ["top", "right", "bottom", "left"] as const;

export const COMPONENT_DEMOS: Record<string, ReactNode> = {
  button: (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="lg">Large</Button>
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="link">Link</Button>
      <Button size="sm">Small</Button>
      <Button size="xs">Tiny</Button>
      <Button size="icon" aria-label="Add">+</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
  card: (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>A simple card</CardTitle>
        <CardDescription>A title, a line of text, and an action.</CardDescription>
      </CardHeader>
      <CardContent>Cards hold related content in one frame.</CardContent>
      <CardFooter>
        <Button size="sm">Learn more</Button>
      </CardFooter>
    </Card>
  ),
  input: (
    <div className="grid w-full max-w-sm gap-3">
      <label className="grid gap-2 ic-ink text-xl">
        Name
        <Input placeholder="Your name" defaultValue="Ada" />
      </label>
      <label className="grid gap-2 ic-ink text-xl">
        Email
        <Input aria-invalid defaultValue="ada@" />
        <Badge variant="destructive">Needs a full address</Badge>
      </label>
      <label className="grid gap-2 ic-ink text-xl">
        Password
        <Input type="password" defaultValue="thumbs" />
      </label>
      <label className="grid gap-2 ic-ink text-xl">
        Nickname
        <Input placeholder="Not yet" disabled />
      </label>
    </div>
  ),
  textarea: (
    <label className="grid w-full max-w-sm gap-2 ic-ink text-xl">
      Message
      <Textarea placeholder="Write a short message..." />
      <Textarea aria-invalid aria-label="Message to fix" defaultValue="Too short." />
    </label>
  ),
  checkbox: (
    <div className="flex flex-wrap gap-6 ic-ink text-xl">
      <label className="flex items-center gap-2.5">
        <Checkbox defaultChecked /> I agree to the terms
      </label>
      <label className="flex items-center gap-2.5">
        <Checkbox /> Send me updates
      </label>
      <label className="flex items-center gap-2.5">
        <Checkbox indeterminate /> Some of them
      </label>
      <label className="flex items-center gap-2.5">
        <Checkbox aria-invalid /> Please check this
      </label>
      <label className="flex items-center gap-2.5">
        <Checkbox disabled defaultChecked /> Dried out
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
        <SelectSeparator />
        <SelectItem value="principal" disabled>Principal</SelectItem>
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
        <AlertTitle>Careful, wet clay</AlertTitle>
        <AlertDescription>It takes a night to dry.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Something went wrong.</AlertTitle>
        <AlertDescription>Please check your input and <a href="#alert">try again</a>.</AlertDescription>
      </Alert>
    </div>
  ),
  tabs: (
    <div className="grid gap-8">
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
    <Tabs defaultValue="props" className="max-w-md">
      <TabsList variant="line">
        <TabsTrigger value="props">Props</TabsTrigger>
        <TabsTrigger value="examples">Examples</TabsTrigger>
        <TabsTrigger value="changes" disabled>Changes</TabsTrigger>
      </TabsList>
      <TabsContent value="props">The plain-word style, for quieter tabs.</TabsContent>
      <TabsContent value="examples">The green roll moves to the chosen word.</TabsContent>
    </Tabs>
    </div>
  ),
  accordion: (
    <Accordion defaultValue={["what"]} className="max-w-md">
      <AccordionItem value="what">
        <AccordionTrigger>Who made this?</AccordionTrigger>
        <AccordionContent>Four thumbs.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="install">
        <AccordionTrigger>How do I clean it?</AccordionTrigger>
        <AccordionContent>Warm soapy water, and a soft brush for the corners.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="theme">
        <AccordionTrigger>Can I change the colours?</AccordionTrigger>
        <AccordionContent>Yes. Every clay colour is a theme variable.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  dialog: (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Open dialog</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Squash it?</DialogTitle>
          <DialogDescription>The dialog goes flat, and so does your draft.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Keep</DialogClose>
          <DialogClose render={<Button variant="destructive" />}>Squash</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  tooltip: (
    <div className="flex flex-wrap gap-4">
      {SIDES.map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" />}>{side}</TooltipTrigger>
          <TooltipContent side={side}>A helpful tip.</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
};
