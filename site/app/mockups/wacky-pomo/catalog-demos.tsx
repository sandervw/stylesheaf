/** One live example per Wacky Pomo component, keyed by catalog name. */
import type { ReactNode } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../../../../registry/wacky-pomo/base-ui/accordion.tsx";
import { Alert, AlertDescription, AlertTitle } from "../../../../registry/wacky-pomo/base-ui/alert.tsx";
import { Badge } from "../../../../registry/wacky-pomo/base-ui/badge.tsx";
import { Porthole } from "../../../../registry/wacky-pomo/base-ui/board.tsx";
import { Button } from "../../../../registry/wacky-pomo/base-ui/button.tsx";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../../../registry/wacky-pomo/base-ui/card.tsx";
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
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "../../../../registry/wacky-pomo/base-ui/empty.tsx";
import { Input } from "../../../../registry/wacky-pomo/base-ui/input.tsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../registry/wacky-pomo/base-ui/select.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../registry/wacky-pomo/base-ui/tabs.tsx";
import { Textarea } from "../../../../registry/wacky-pomo/base-ui/textarea.tsx";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../../../registry/wacky-pomo/base-ui/tooltip.tsx";

const ROLES = [
  { label: "Student", value: "student" },
  { label: "Teacher", value: "teacher" },
  { label: "Visitor", value: "visitor" },
];
const LABEL = "grid gap-1 wp-text text-lg font-bold text-wp-navy";

/** Every catalog component's example. */
export const COMPONENT_DEMOS: Record<string, ReactNode> = {
  button: (
    <div className="flex flex-wrap items-center gap-5">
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
    <div className="grid w-full max-w-sm gap-4">
      <label className={LABEL}>
        Name
        <Input placeholder="Your name" defaultValue="Ada" />
      </label>
      <label className={LABEL}>
        Email
        <Input aria-invalid defaultValue="ada@" />
        <Badge variant="destructive">needs a full address</Badge>
      </label>
    </div>
  ),
  textarea: (
    <label className={`${LABEL} w-full max-w-sm`}>
      Message
      <Textarea placeholder="Write a short message..." />
    </label>
  ),
  checkbox: (
    <div className="flex flex-wrap gap-x-7 gap-y-3 wp-text text-lg font-medium text-wp-navy">
      <label className="flex items-center gap-3">
        <Checkbox defaultChecked /> I agree to the terms
      </label>
      <label className="flex items-center gap-3">
        <Checkbox /> Send me updates
      </label>
    </div>
  ),
  select: (
    <Select items={ROLES} defaultValue="teacher">
      <SelectTrigger aria-label="Role" className="w-56">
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
    <div className="flex flex-wrap gap-4">
      <Badge>New</Badge>
      <Badge variant="secondary">Beta</Badge>
      <Badge variant="outline">Draft</Badge>
      <Badge variant="destructive">Late</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
  alert: (
    <div className="grid w-full max-w-lg gap-5">
      <Alert>
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>This board explains what changed.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Something went wrong.</AlertTitle>
        <AlertDescription>Please check your input and <a href="#alert" className="underline">try again</a>.</AlertDescription>
      </Alert>
    </div>
  ),
  tabs: (
    <Tabs defaultValue="overview" className="w-full max-w-md">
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
    <Accordion defaultValue={["what"]} className="w-full max-w-md">
      <AccordionItem value="what">
        <AccordionTrigger>What is Wacky Pomo?</AccordionTrigger>
        <AccordionContent>A React component library on a 1990s activity centre wall.</AccordionContent>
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
          <Porthole className="w-full" />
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
