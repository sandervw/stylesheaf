import type { Metadata } from "next";
import { signedOffLibraries } from "../../../../core/catalog/index.ts";
import { HomeSlices } from "../../(home)/home-slices.tsx";

export const metadata: Metadata = { title: "Home page mock-up", robots: { index: false, follow: false } };

/** The home page once every signed-off library is live. */
export default function HomeMockup() {
  return <HomeSlices libraries={signedOffLibraries()} />;
}
