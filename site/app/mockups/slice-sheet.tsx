/** Draws a library's home page art, to be photographed as pictures. */
import type { ReactNode } from "react";

/** Four columns by three rows that repeat edge to edge. */
const SCENE_ROWS = [
  [["button"], ["input"], ["tabs", "checkbox"], ["alert"]],
  [["accordion"], ["badge", "select"], ["card"], ["empty"]],
  [["textarea"], ["button", "badge"], ["alert"], ["select", "checkbox"]],
];
const COPIES = [0, 1, 2];

/** One full scene: every row once, each shifted from the last. */
function Scene({ demos, papers }: { demos: Record<string, ReactNode>; papers: string[] }) {
  return SCENE_ROWS.map((cells, row) => (
    <div key={row} className="flex h-[340px] items-center" style={{ marginLeft: row * -150, marginRight: row * 150 }}>
      {cells.map((names, column) => (
        <div key={column} className="w-[440px] shrink-0 px-4.5">
          <div className={`grid gap-5 ${papers[(row + column) % papers.length]}`}>
            {names.map((name) => (
              <div key={name} className="grid">{demos[name]}</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ));
}

/** The scene tile, the title's plate, and the name label. */
export function SliceSheet({ demos, papers, ground, plate, plateBacking, title, label }: {
  demos: Record<string, ReactNode>;
  papers: string[];
  ground: string;
  plate: string;
  /** What lies under the title, when classes cannot draw it. */
  plateBacking?: ReactNode;
  title: string;
  label: ReactNode;
}) {
  return (
    <main className="grid gap-20">
      <div className={`relative w-max overflow-hidden ${ground}`} inert>
        <div className="grid grid-cols-3">
          {COPIES.flatMap((down) => COPIES.map((across) => (
            <div key={`${down}-${across}`} data-slice={down === 1 && across === 1 ? "scene" : undefined}>
              <Scene demos={demos} papers={papers} />
            </div>
          )))}
        </div>
      </div>
      <div className="w-[960px] p-5" data-slice="plate">
        <div className={plate}>
          {plateBacking}
          <svg viewBox="0 0 1000 200" className="block w-full">
            <text x="60" y="146" textLength="860" lengthAdjust="spacingAndGlyphs" fill="currentColor" className={title}>
              Stylesheaf
            </text>
          </svg>
        </div>
      </div>
      <div className="w-max p-4" data-slice="label">{label}</div>
    </main>
  );
}
