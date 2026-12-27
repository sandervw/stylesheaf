"use client";

import { type ReactNode, useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "../../../../registry/corporate-cyberspace/base-ui/alert.tsx";
import { Badge } from "../../../../registry/corporate-cyberspace/base-ui/badge.tsx";
import { Button } from "../../../../registry/corporate-cyberspace/base-ui/button.tsx";
import { Checkbox } from "../../../../registry/corporate-cyberspace/base-ui/checkbox.tsx";
import { Input } from "../../../../registry/corporate-cyberspace/base-ui/input.tsx";
import { Lettering } from "../../../../registry/corporate-cyberspace/base-ui/lettering.tsx";
import { COMPONENT_DEMOS } from "./component-demos.tsx";

const SLOW_RATE = 0.15;

/** Slows every animation on the page until told to stop. */
function slowMotion() {
  let frame = 0;
  const slowDown = () => {
    for (const animation of document.getAnimations()) animation.playbackRate = SLOW_RATE;
    frame = requestAnimationFrame(slowDown);
  };
  slowDown();
  return () => cancelAnimationFrame(frame);
}

/** Replays something that moves as it arrives. */
function Replay({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0);
  return (
    <div className="grid w-full justify-items-start gap-4">
      <div key={run} className="w-full">{children}</div>
      <Button variant="outline" size="sm" onClick={() => setRun(run + 1)}>Replay</Button>
    </div>
  );
}

/** A field that turns into lamps when its address is wrong. */
function CheckedField() {
  const [wrong, setWrong] = useState(false);
  return (
    <div className="grid w-full max-w-sm justify-items-start gap-3">
      <Input aria-label="Email" aria-invalid={wrong} defaultValue="ada@" />
      <Button variant="outline" size="sm" onClick={() => setWrong(!wrong)}>{wrong ? "Clear" : "Send"}</Button>
      {wrong && <Badge variant="destructive">needs a full address</Badge>}
    </div>
  );
}

const MOTIONS: { name: string; hint: string; demos: ReactNode[] }[] = [
  {
    name: "Smear and snap",
    hint: "Open the dialog. Replay the alert.",
    demos: [
      COMPONENT_DEMOS.dialog,
      <Replay key="alert">
        <Alert>
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>This plate explains what changed.</AlertDescription>
        </Alert>
      </Replay>,
    ],
  },
  { name: "Live wire", hint: "Open a row. Switch tabs.", demos: [COMPONENT_DEMOS.accordion, COMPONENT_DEMOS.tabs] },
  { name: "Ghost launch", hint: "Press and let go. Hover over the card.", demos: [COMPONENT_DEMOS.button, COMPONENT_DEMOS.card] },
  {
    name: "Ticker",
    hint: "Send the bad address. Replay the warning.",
    demos: [
      <CheckedField key="field" />,
      <Replay key="alert">
        <Alert variant="destructive">
          <AlertTitle>Something went wrong.</AlertTitle>
          <AlertDescription>Please check your input.</AlertDescription>
        </Alert>
      </Replay>,
    ],
  },
  { name: "Slats", hint: "Open the select. The dialog's backdrop does it too.", demos: [COMPONENT_DEMOS.select, COMPONENT_DEMOS.dialog] },
  { name: "Frames lock", hint: "Tick a box. Click into a field.", demos: [COMPONENT_DEMOS.checkbox, COMPONENT_DEMOS.textarea] },
  {
    name: "Neon strike",
    hint: "Hover over both buttons.",
    demos: [COMPONENT_DEMOS.tooltip, <Button key="ghost" variant="ghost">Ghost</Button>],
  },
];

/** Every motion beside the components that use it, with slow motion. */
export function MotionBench() {
  const [slow, setSlow] = useState(false);
  useEffect(() => (slow ? slowMotion() : undefined), [slow]);
  return (
    <section aria-labelledby="motion" className="grid grid-cols-1 gap-10">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h1 id="motion" className="text-5xl"><Lettering>Motion bench</Lettering></h1>
        <label className="flex items-center gap-2.5 cc-label text-xl">
          <Checkbox checked={slow} onCheckedChange={setSlow} /> Slow motion
        </label>
      </div>
      {MOTIONS.map((motion) => (
        <section key={motion.name} aria-label={motion.name} className="grid grid-cols-1 gap-6 border-t border-cc-soft/40 pt-6">
          <div className="grid gap-2">
            <h2 className="text-3xl"><Lettering>{motion.name}</Lettering></h2>
            <p className="cc-label text-lg text-cc-soft">{motion.hint}</p>
          </div>
          <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-2">
            {motion.demos.map((demo, place) => <div key={place} className="grid grid-cols-1 justify-items-start">{demo}</div>)}
          </div>
        </section>
      ))}
    </section>
  );
}
