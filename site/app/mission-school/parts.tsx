/** A component's parts and props, set on Mission School's paper. */
import type { Base } from "../../../core/catalog/index.ts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../registry/mission-school/base-ui/tabs.tsx";
import type { Part, Property } from "../../lib/component-parts.ts";

const BASE_NAMES: Record<Base, string> = { "base-ui": "Base UI", radix: "Radix" };
const CELL = "border-b border-ms-ink/25 py-3 pr-5 align-top";

/** Text with backticked words as code, and links and keys as words. */
export function InlineCode({ text }: { text: string }) {
  const pieces = text.replace(/\[([^\]]+)\]\([^)]+\)|<\/?kbd>/g, "$1").split("`");
  return pieces.map((piece, place) => (place % 2 === 1 ? <code key={place} className="font-bold">{piece}</code> : piece));
}

/** One prop's row; its description stops at the first paragraph or list. */
function PropertyRow({ property }: { property: Property }) {
  const [summary] = property.description.split(/\n\n|\n- /);
  return (
    <tr>
      <th scope="row" className={`${CELL} text-left`}>
        {property.name}
        {property.required && <span className="block font-normal text-ms-mark">required</span>}
      </th>
      <td className={`${CELL} w-full`}>
        <code className="font-ms-type wrap-anywhere">{property.type}</code>
        {summary !== "" && (
          <p className="mt-1 text-ms-soft">
            <InlineCode text={summary} />
          </p>
        )}
      </td>
      <td className={CELL}>{property.defaultValue?.replaceAll("'", '"') ?? "none"}</td>
    </tr>
  );
}

/** One part: what it is, then the props it adds. */
function PartSection({ part }: { part: Part }) {
  return (
    <section className="mt-9 first:mt-4">
      <h3 className="text-xl font-bold">{part.name}</h3>
      <p>
        <InlineCode text={part.description} />
      </p>
      {part.props.length === 0 ? (
        <p className="mt-2 text-ms-soft">Takes the same props as its HTML element.</p>
      ) : (
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-md text-sm">
            <thead>
              <tr className="text-left">
                <th scope="col" className={CELL}>Prop</th>
                <th scope="col" className={CELL}>Type</th>
                <th scope="col" className={CELL}>Default</th>
              </tr>
            </thead>
            <tbody>
              {part.props.map((property) => (
                <PropertyRow key={property.name} property={property} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/** Each base's parts, behind a tab when the component has both. */
export function PartsByBase({ variants }: { variants: { base: Base; parts: Part[] }[] }) {
  const [first] = variants;
  if (variants.length === 1) {
    return first.parts.map((part) => <PartSection key={part.name} part={part} />);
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
            <PartSection key={part.name} part={part} />
          ))}
        </TabsContent>
      ))}
    </Tabs>
  );
}
