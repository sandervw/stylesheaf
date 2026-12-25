/** A component's parts and props, dressed by its library. */
import { type ComponentType, Fragment, type ReactNode } from "react";
import { type Base, BASE_NAMES } from "../../core/catalog/index.ts";
import type { Part, Property } from "../lib/component-parts.ts";

const CELL = "border-b py-3 pr-5 align-top";

/** The library's own tabs and classes. */
export interface PartsLook {
  Tabs: ComponentType<{ defaultValue: string; children: ReactNode }>;
  TabsList: ComponentType<{ "aria-label": string; children: ReactNode }>;
  TabsTrigger: ComponentType<{ value: string; children: ReactNode }>;
  TabsContent: ComponentType<{ value: string; children: ReactNode }>;
  line: string;
  type: string;
  soft: string;
  mark: string;
  /** What holds each part; plain sections when left out. */
  PartFrame?: ComponentType<{ children: ReactNode }>;
}

/** Text with backticked words as code, and links and keys as words. */
export function InlineCode({ text }: { text: string }) {
  const pieces = text.replace(/\[([^\]]+)\]\([^)]+\)|<\/?kbd>/g, "$1").split("`");
  return pieces.map((piece, place) => (place % 2 === 1 ? <code key={place} className="font-bold">{piece}</code> : piece));
}

/** One prop's row; its description stops at the first paragraph or list. */
function PropertyRow({ property, look }: { property: Property; look: PartsLook }) {
  const [summary] = property.description.split(/\n\n|\n- /);
  const cell = `${CELL} ${look.line}`;
  return (
    <tr>
      <th scope="row" className={`${cell} text-left`}>
        {property.name}
        {property.required && <span className={`block font-normal ${look.mark}`}>required</span>}
      </th>
      <td className={`${cell} w-full`}>
        <code className={`${look.type} wrap-anywhere`}>{property.type}</code>
        {summary !== "" && (
          <p className={`mt-1 ${look.soft}`}>
            <InlineCode text={summary} />
          </p>
        )}
      </td>
      <td className={cell}>{property.defaultValue?.replaceAll("'", '"') ?? "none"}</td>
    </tr>
  );
}

/** One part: what it is, then the props it adds. */
function PartSection({ part, look }: { part: Part; look: PartsLook }) {
  const cell = `${CELL} ${look.line}`;
  const Frame = look.PartFrame ?? Fragment;
  return (
    <section className="mt-9 first:mt-4">
      <Frame>
        <h3 className="text-xl font-bold">{part.name}</h3>
        <p>
          <InlineCode text={part.description} />
        </p>
        {part.props.length === 0 ? (
          <p className={`mt-2 ${look.soft}`}>Takes the same props as its HTML element.</p>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-md text-sm">
              <thead>
                <tr className="text-left">
                  <th scope="col" className={cell}>Prop</th>
                  <th scope="col" className={cell}>Type</th>
                  <th scope="col" className={cell}>Default</th>
                </tr>
              </thead>
              <tbody>
                {part.props.map((property) => (
                  <PropertyRow key={property.name} property={property} look={look} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Frame>
    </section>
  );
}

/** Each base's parts, behind a tab when the component has both. */
export function PartsByBase({ variants, look }: { variants: { base: Base; parts: Part[] }[]; look: PartsLook }) {
  const { Tabs, TabsList, TabsTrigger, TabsContent } = look;
  const [first] = variants;
  if (variants.length === 1) {
    return first.parts.map((part) => <PartSection key={part.name} part={part} look={look} />);
  }
  return (
    <Tabs defaultValue={first.base}>
      <TabsList aria-label="Base">
        {variants.map(({ base }) => (
          <TabsTrigger key={base} value={base}>
            {BASE_NAMES[base]}
          </TabsTrigger>
        ))}
      </TabsList>
      {variants.map(({ base, parts }) => (
        <TabsContent key={base} value={base}>
          {parts.map((part) => (
            <PartSection key={part.name} part={part} look={look} />
          ))}
        </TabsContent>
      ))}
    </Tabs>
  );
}
