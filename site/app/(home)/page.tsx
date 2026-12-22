import { liveLibraries } from "../../../core/catalog/index.ts";
import { HomeSlices } from "./home-slices.tsx";

/** The home page: every live library. */
export default function HomePage() {
  return <HomeSlices libraries={liveLibraries()} />;
}
