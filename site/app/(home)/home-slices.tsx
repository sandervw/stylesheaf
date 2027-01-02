/** The home page: a diagonal slice per library, each in its look. */
import type { StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import type { Library } from "../../../core/catalog/index.ts";
import { SiteLinks } from "./site-links.tsx";
import styles from "./home-slices.module.css";
import corporateCyberspaceLabel from "./slices/corporate-cyberspace/label.webp";
import corporateCyberspacePlate from "./slices/corporate-cyberspace/plate.webp";
import corporateCyberspaceScene from "./slices/corporate-cyberspace/scene.webp";
import corporateCyberspaceSceneSmall from "./slices/corporate-cyberspace/scene-small.webp";
import googieKitschLabel from "./slices/googie-kitsch/label.webp";
import googieKitschPlate from "./slices/googie-kitsch/plate.webp";
import googieKitschScene from "./slices/googie-kitsch/scene.webp";
import googieKitschSceneSmall from "./slices/googie-kitsch/scene-small.webp";
import indiecraftLabel from "./slices/indiecraft/label.webp";
import indiecraftPlate from "./slices/indiecraft/plate.webp";
import indiecraftScene from "./slices/indiecraft/scene.webp";
import indiecraftSceneSmall from "./slices/indiecraft/scene-small.webp";
import missionSchoolLabel from "./slices/mission-school/label.webp";
import missionSchoolPlate from "./slices/mission-school/plate.webp";
import missionSchoolScene from "./slices/mission-school/scene.webp";
import missionSchoolSceneSmall from "./slices/mission-school/scene-small.webp";
import proofLabel from "./slices/proof/label.webp";
import proofPlate from "./slices/proof/plate.webp";
import proofScene from "./slices/proof/scene.webp";
import proofSceneSmall from "./slices/proof/scene-small.webp";
import wackyPomoLabel from "./slices/wacky-pomo/label.webp";
import wackyPomoPlate from "./slices/wacky-pomo/plate.webp";
import wackyPomoScene from "./slices/wacky-pomo/scene.webp";
import wackyPomoSceneSmall from "./slices/wacky-pomo/scene-small.webp";

interface SliceArt {
  scene: StaticImageData;
  sceneSmall: StaticImageData;
  plate: StaticImageData;
  label: StaticImageData;
}

const SLICE_ART: Record<string, SliceArt> = {
  "mission-school": {
    scene: missionSchoolScene,
    sceneSmall: missionSchoolSceneSmall,
    plate: missionSchoolPlate,
    label: missionSchoolLabel,
  },
  indiecraft: { scene: indiecraftScene, sceneSmall: indiecraftSceneSmall, plate: indiecraftPlate, label: indiecraftLabel },
  "corporate-cyberspace": {
    scene: corporateCyberspaceScene,
    sceneSmall: corporateCyberspaceSceneSmall,
    plate: corporateCyberspacePlate,
    label: corporateCyberspaceLabel,
  },
  "googie-kitsch": { scene: googieKitschScene, sceneSmall: googieKitschSceneSmall, plate: googieKitschPlate, label: googieKitschLabel },
  "wacky-pomo": { scene: wackyPomoScene, sceneSmall: wackyPomoSceneSmall, plate: wackyPomoPlate, label: wackyPomoLabel },
  proof: { scene: proofScene, sceneSmall: proofSceneSmall, plate: proofPlate, label: proofLabel },
};

/** One library's slice: its components, name, and share of the title. */
function Slice({ library, place, count }: { library: Library; place: number; count: number }) {
  const art = SLICE_ART[library.slug];
  if (art === undefined) throw new Error(`No slice art for ${library.slug}`);
  const pictures = {
    "--place": place,
    "--scene": `url(${art.scene.src})`,
    "--scene-small": `url(${art.sceneSmall.src})`,
  } as CSSProperties;
  return (
    <li
      className={styles.slice}
      style={pictures}
      data-above-middle={place * 2 + 3 === count || undefined}
      data-over-title={place * 2 + 2 === count || undefined}
      data-middle={place * 2 + 1 === count || undefined}
      data-under-links={place * 2 === count || undefined}
      data-below-middle={place * 2 - 1 === count || undefined}
    >
      <a href={`/${library.slug}`} className={styles.link}>
        <span className={styles.scene} />
        <img className={styles.label} src={art.label.src} width={art.label.width} height={art.label.height} alt={`${library.name}, ${library.era}`} />
      </a>
      <img className={styles.plate} src={art.plate.src} width={art.plate.width} height={art.plate.height} alt="" fetchPriority="high" />
    </li>
  );
}

/** Every given library as a slice, with the site's title across them. */
export function HomeSlices({ libraries }: { libraries: Library[] }) {
  return (
    <main className={styles.page} data-fills-window style={{ "--count": libraries.length } as CSSProperties}>
      <h1 className="sr-only">Stylesheaf</h1>
      <ul className={styles.slices}>
        {libraries.map((library, place) => (
          <Slice key={library.slug} library={library} place={place} count={libraries.length} />
        ))}
      </ul>
      <SiteLinks />
    </main>
  );
}
