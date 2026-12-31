/** One live example per Googie Kitsch component, keyed by catalog name. */
import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../../registry/googie-kitsch/base-ui/accordion.tsx";
import { Alert, AlertDescription, AlertTitle } from "../../../../registry/googie-kitsch/base-ui/alert.tsx";
import { Badge } from "../../../../registry/googie-kitsch/base-ui/badge.tsx";
import { Button } from "../../../../registry/googie-kitsch/base-ui/button.tsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../registry/googie-kitsch/base-ui/card.tsx";
import { Checkbox } from "../../../../registry/googie-kitsch/base-ui/checkbox.tsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../registry/googie-kitsch/base-ui/dialog.tsx";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../../../registry/googie-kitsch/base-ui/empty.tsx";
import { Atom } from "../../../../registry/googie-kitsch/base-ui/emblem.tsx";
import { Input } from "../../../../registry/googie-kitsch/base-ui/input.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../registry/googie-kitsch/base-ui/select.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/googie-kitsch/base-ui/tabs.tsx";
import { Textarea } from "../../../../registry/googie-kitsch/base-ui/textarea.tsx";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../../registry/googie-kitsch/base-ui/tooltip.tsx";

const ROLES = [
  { label: "Student", value: "student" },
  { label: "Teacher", value: "teacher" },
  { label: "Visitor", value: "visitor" },
];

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
    <Card className="w-full max-w-md">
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
      <label className="grid gap-2 gk-text text-xl focus-within:text-gk-gold">
        Name
        <Input placeholder="Your name" defaultValue="Ada" />
      </label>
      <label className="grid gap-2 gk-text text-xl focus-within:text-gk-gold">
        Email
        <Input aria-invalid defaultValue="ada@" />
        <Badge variant="destructive">needs a full address</Badge>
      </label>
    </div>
  ),
  textarea: (
    <label className="grid w-full max-w-sm gap-2 gk-text text-xl focus-within:text-gk-gold">
      Message
      <Textarea placeholder="Write a short message..." />
    </label>
  ),
  checkbox: (
    <div className="flex flex-wrap gap-6 gk-text text-xl">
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
        <AlertDescription>This sign explains what changed.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Something went wrong.</AlertTitle>
        <AlertDescription>Please check your input and <a href="#alert">try again</a>.</AlertDescription>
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
        <AccordionTrigger>What is Googie Kitsch?</AccordionTrigger>
        <AccordionContent>A React component library on 1950s roadside signs.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="install">
        <AccordionTrigger>How do I install it?</AccordionTrigger>
        <AccordionContent>One shadcn command per component.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="theme">
        <AccordionTrigger>Can I change the colours?</AccordionTrigger>
        <AccordionContent>Yes. Every colour is a theme variable.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  dialog: (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Open dialog</DialogTrigger>
      <DialogContent>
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
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
        <TooltipContent side="right">A helpful tip.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  empty: (
    <Empty className="w-full max-w-lg">
      <EmptyHeader>
        <EmptyMedia>
          <Atom className="w-28 text-gk-paper" />
        </EmptyMedia>
        <EmptyTitle>No homework yet</EmptyTitle>
        <EmptyDescription>Assignments you add will show up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Add an assignment</Button>
      </EmptyContent>
    </Empty>
  ),
};
