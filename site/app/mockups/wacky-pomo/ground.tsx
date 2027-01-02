/** The painted wall behind the coded page: big leaning planes and portholes. */
import { Porthole } from "../../../../registry/wacky-pomo/base-ui/board.tsx";

type Plane = readonly [paint: string, points: string];

/** The wall behind the top bar and banner, 1152 by 440. */
const TOP_PLANES: readonly Plane[] = [
  ["var(--color-wp-pink)", "0,0 232,0 216,24 0,30"],
  ["var(--color-wp-yellow)", "700,0 1152,0 1152,138 990,110 706,24"],
  ["var(--color-wp-lilac)", "0,142 164,128 180,394 0,402"],
  ["var(--color-wp-periwinkle)", "194,84 726,86 738,142 198,142"],
  ["var(--color-wp-periwinkle)", "136,196 258,188 258,408 148,402"],
  ["var(--color-wp-lilac)", "754,128 1020,106 958,430 750,404"],
  ["var(--color-wp-pink)", "962,290 1152,282 1152,440 946,440"],
];

/** The wall behind the components, in a 1152 by 1030 box. */
const BODY_PLANES: readonly Plane[] = [
  ["var(--color-wp-pink)", "0,668 170,738 152,1030 0,1030"],
  ["var(--color-wp-pink)", "984,8 1152,0 1152,342 1000,372"],
  ["var(--color-wp-grey)", "1000,372 1152,342 1152,728 950,796"],
  ["var(--color-wp-pink)", "950,796 1152,728 1152,1030 930,1030"],
];

/** One stretch of wall, scaled to fill its section. */
function Wall({ planes, height }: { planes: readonly Plane[]; height: number }) {
  return (
    <svg aria-hidden viewBox={`0 0 1152 ${height}`} preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full">
      {planes.map(([paint, points]) => (
        <polygon key={points} points={points} fill={paint} />
      ))}
    </svg>
  );
}

/** The top wall, with its two portholes. */
export function TopWall() {
  return (
    <>
      <Wall planes={TOP_PLANES} height={440} />
      <Porthole className="absolute top-[45%] left-[3%] -z-10 w-[9%] -translate-y-1/2" />
      <Porthole className="absolute top-[40%] right-[3.5%] -z-10 w-[8.4%] -translate-y-1/2" />
    </>
  );
}

/** The wall behind the components, with its three portholes. */
export function BodyWall() {
  return (
    <>
      <Wall planes={BODY_PLANES} height={1030} />
      <Porthole className="absolute top-[14%] right-[1.5%] -z-10 w-[8.4%]" />
      <Porthole className="absolute top-[49%] right-[3%] -z-10 w-[9%]" />
      <Porthole className="absolute top-[76%] left-[3.5%] -z-10 w-[9%]" />
    </>
  );
}
