/** Faces sheet: seeded faces and the five moods. */
import type { Metadata } from "next";
import { Face, type Mood } from "../../../../../registry/mission-school/base-ui/face.tsx";

export const metadata: Metadata = { title: "Mission School faces", robots: { index: false, follow: false } };

const SEEDS = Array.from({ length: 16 }, (_, step) => `person-${step}`);
const MOODS: Mood[] = ["bored", "alarmed", "smug", "pleased", "annoyed"];

/** The faces sheet. */
export default function Faces() {
  return (
    <main className="ms-table min-h-screen p-8 font-ms-type text-ms-ink">
      <div className="ms-scrap ms-paper-bone grid max-w-5xl gap-8 p-10 [--ms-depth:24px]" data-faces>
        <section aria-label="Seeds" className="grid grid-cols-8 gap-x-4 gap-y-6">
          {SEEDS.map((seed) => (
            <Face key={seed} seed={seed} className="w-full" />
          ))}
        </section>
        <section aria-label="Moods" className="grid grid-cols-5 gap-6">
          {MOODS.map((mood) => (
            <figure key={mood} className="grid justify-items-center gap-2">
              <Face seed="person-1" mood={mood} className="w-full" />
              <figcaption className="text-sm font-bold uppercase">{mood}</figcaption>
            </figure>
          ))}
        </section>
      </div>
    </main>
  );
}
