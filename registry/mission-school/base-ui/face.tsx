import * as React from "react"

import { cn as classNames } from "@/lib/utils"

const MOODS = ["bored", "alarmed", "smug", "pleased", "annoyed"] as const
type Mood = (typeof MOODS)[number]
type Pose = "bust" | "peek"
type Hair = { back?: string; front?: string; curls?: boolean; spikes?: boolean; earrings?: boolean }

/** Whole names: Tailwind drops any theme colour it cannot find in full. */
const INK = "var(--color-ms-ink)"
const PAGE = "var(--color-ms-page)"
const SOFT = "var(--color-ms-soft)"
const RED = "var(--color-ms-red)"
const BONE = "var(--color-ms-bone)"
const KRAFT = "var(--color-ms-kraft)"
const TEAL = "var(--color-ms-teal)"
const LINE = { stroke: INK, strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round" } as const
const SKIN_TONES = ["light", "light", "light", "tan", "brown"].map((tone) => `var(--ms-face-skin, var(--ms-skin-${tone}))`)
const HAIR_TONES = [INK, INK, INK, SOFT, RED, BONE]
const CLOTH_TONES = [KRAFT, TEAL, PAGE, RED, BONE, SOFT]
const EYE_LINE = 56
const VIEW_BOXES: Record<Pose, string> = { bust: "-6 -16 132 152", peek: "-6 -16 132 130" }

/** Head outlines, with the x where each left ear sits. */
const HEADS = [
  { path: "M60 100C42 100 29 82 29 57S42 14 60 14 91 32 91 57 78 100 60 100Z", ear: 30 },
  { path: "M60 98C38 98 25 82 25 60S38 22 60 22 95 38 95 60 82 98 60 98Z", ear: 26 },
  { path: "M60 102C43 102 32 93 31 78L30 36C30 21 43 12 60 12S90 21 90 36L89 78C88 93 77 102 60 102Z", ear: 30 },
  { path: "M60 100C40 100 28 92 28 76V38C28 24 40 18 60 18S92 24 92 38V76C92 92 80 100 60 100Z", ear: 28 },
  { path: "M60 102C36 102 24 92 25 74 26 58 30 44 33 34 37 24 47 18 60 18S83 24 87 34C90 44 94 58 95 74 96 92 84 102 60 102Z", ear: 28 },
]

/** Hair pieces: behind the head, over it, or drawn curls and spikes. */
const HAIRS: Hair[] = [
  { front: "M27 54C20 26 38 6 62 7S100 26 93 54C91 42 87 33 80 30 68 33 52 30 42 24 36 31 31 40 27 54Z" },
  {
    back: "M60 2C25 2 11 30 14 58 15 70 9 80 1 84 7 93 22 93 30 85 32 83 34 80 34 78H86C86 80 88 83 90 85 98 93 113 93 119 84 111 80 105 70 106 58 109 30 95 2 60 2Z",
    front: "M28 50C28 24 42 11 60 11S92 24 92 50C86 34 74 27 62 30 50 32 38 38 28 50Z",
    earrings: true,
  },
  { curls: true, earrings: true },
  { front: "M21 60C14 48 18 34 29 32 34 39 33 50 29 60ZM99 60C106 48 102 34 91 32 86 39 87 50 91 60Z" },
  {
    back: "M60 -11C43 -11 35 0 37 14 39 23 49 25 60 25S81 23 83 14C85 0 77 -11 60 -11Z",
    front: "M28 52C26 28 40 14 60 14S95 28 92 52C88 36 79 29 67 28 54 28 42 33 34 41 31 44 29 48 28 52Z",
    earrings: true,
  },
  { spikes: true },
]

/** Clothes over the shoulders: each a list of shapes and fills. */
const CLOTHES: { d: string; fill: string }[][] = [
  [{ d: "M49 108 60 127 71 108Z", fill: PAGE }, { d: "M57 113H63L64 126 60 132 56 126Z", fill: INK }, { d: "M45 108 56 133M75 108 64 133", fill: "none" }],
  [{ d: "M48 108 54 120 60 112 66 120 72 108Z", fill: PAGE }, { d: "M60 112V134", fill: "none" }],
  [{ d: "M60 113C54 123 42 121 44 109ZM60 113C66 123 78 121 76 109Z", fill: PAGE }],
  [{ d: "M46 109C51 119 69 119 74 109", fill: "none" }],
  [{ d: "M49 108 60 124 71 108Z", fill: PAGE }, { d: "M53 113 60 117 53 121ZM67 113 60 117 67 121Z", fill: INK }],
]

/** Noses, drawn down the middle of the face. */
const NOSES = [
  "M63 52 55 78H64",
  "M61 54C60 64 52 70 53 76 54 82 66 82 68 77 69 73 65 72 63 74",
  "M62 56C54 66 53 76 62 78",
  "M61 52 54 78 66 77",
  "M53 74C53 81 60 81 60 76 60 81 67 81 67 74",
]

/** No glasses most often, else cat-eye or square frames. */
const GLASSES = [
  "", "", "", "",
  "M32 49 59 51C59 59 54 64 46 64S33 59 32 49L28 44M88 49 61 51C61 59 66 64 74 64S87 59 88 49L92 44M59 54H61",
  "M33 48H59V64H33ZM61 48H87V64H61ZM59 54H61M33 52 26 50M87 52 94 50",
]

/** Lid line ends, pupil offset and size, and eye opening per mood. */
const LIDS: Record<Mood, { left: [number, number]; right: [number, number]; look: [number, number]; pupil: number; open: number; lidLine: boolean }> = {
  bored: { left: [-1, -1], right: [-1, -1], look: [0, 2], pupil: 3.2, open: 6, lidLine: true },
  alarmed: { left: [-10, -10], right: [-10, -10], look: [0, 0], pupil: 2.4, open: 8, lidLine: false },
  smug: { left: [-0.5, -0.5], right: [-0.5, -0.5], look: [4, 1.8], pupil: 3.2, open: 6, lidLine: true },
  pleased: { left: [-2, -2], right: [-2, -2], look: [0, 1.6], pupil: 3.2, open: 6, lidLine: true },
  annoyed: { left: [-4, 0.5], right: [0.5, -4], look: [0, 2], pupil: 3.2, open: 6, lidLine: true },
}

/** Brow strokes for the left and right eye, per mood. */
const BROWS: Record<Mood, string> = {
  bored: "M34 45C40 42 50 42 56 44M64 44C70 42 80 42 86 45",
  alarmed: "M35 40C38 30 52 30 56 38M64 38C68 30 82 30 85 40",
  smug: "M34 46C40 44 50 44 56 46M64 41C69 35 80 35 86 40",
  pleased: "M34 43C38 38 52 38 56 43M64 43C68 38 82 38 86 43",
  annoyed: "M34 40 57 47M63 47 86 40",
}

const MOUTHS: Record<Mood, { path: string; fill: string }> = {
  bored: { path: "M53 89H67", fill: "none" },
  alarmed: { path: "M60 84C57 84 56 87 56 89S58 95 60 95 64 92 64 89 63 84 60 84Z", fill: INK },
  smug: { path: "M52 89C58 91 64 90 70 85", fill: "none" },
  pleased: { path: "M52 86C56 93 64 93 68 86", fill: "none" },
  annoyed: { path: "M53 92C56 86 64 86 67 92", fill: "none" },
}

/** Extra lines by eye style: lashes, bags, or creases at the corner. */
const EYE_MARKS: ((centre: number, outer: number) => string)[] = [
  () => "",
  (centre, outer) => `M${centre + outer * 10} ${EYE_LINE - 3}l${outer * 4} -3M${centre + outer * 7} ${EYE_LINE - 5}l${outer * 3} -4`,
  (centre) => `M${centre - 8} ${EYE_LINE + 9}C${centre - 3} ${EYE_LINE + 12} ${centre + 3} ${EYE_LINE + 12} ${centre + 8} ${EYE_LINE + 9}`,
  () => "",
  (centre, outer) => `M${centre + outer * 14} ${EYE_LINE - 2}l${outer * 4} -1M${centre + outer * 14} ${EYE_LINE + 2}l${outer * 4} 1`,
]

/** A seeded random source: the same seed gives the same draws. */
function seededDraws(seed: string | number) {
  let state = 2166136261
  for (const character of String(seed)) {
    state = Math.imul(state ^ character.charCodeAt(0), 16777619)
  }
  return (count: number) => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) % count
  }
}

/** The parts a seed picks, always the same for the same seed. */
function pickParts(seed: string | number) {
  const draw = seededDraws(seed)
  return {
    head: HEADS[draw(HEADS.length)],
    hair: HAIRS[draw(HAIRS.length)],
    eyeStyle: draw(EYE_MARKS.length),
    nose: NOSES[draw(NOSES.length)],
    glasses: GLASSES[draw(GLASSES.length)],
    clothes: CLOTHES[draw(CLOTHES.length)],
    skin: SKIN_TONES[draw(SKIN_TONES.length)],
    hairTone: HAIR_TONES[draw(HAIR_TONES.length)],
    clothTone: CLOTH_TONES[draw(CLOTH_TONES.length)],
    browWidth: draw(2) ? 4.6 : 3.2,
    grain: draw(100),
  }
}

/** Wobbles the lines, then cuts the drawing out of shadowed paper. */
function PaperCut({ id, grain }: { id: string; grain: number }) {
  return (
    <filter id={id} x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={grain} result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale={2.2} xChannelSelector="R" yChannelSelector="G" result="drawn" />
      <feMorphology in="drawn" operator="dilate" radius={3.5} result="grown" />
      <feFlood style={{ floodColor: PAGE }} result="paper" />
      <feComposite in="paper" in2="grown" operator="in" result="cut" />
      <feGaussianBlur in="grown" stdDeviation={1.8} />
      <feOffset dy={2.5} result="dropped" />
      <feFlood floodColor="#000" floodOpacity={0.4} />
      <feComposite in2="dropped" operator="in" result="shadow" />
      <feMerge>
        <feMergeNode in="shadow" />
        <feMergeNode in="cut" />
        <feMergeNode in="drawn" />
      </feMerge>
    </filter>
  )
}

/** One eye: white, pupil, and a skin lid at the mood's line. */
function Eye({ centre, mood, style, side, skin, clipId }: { centre: number; mood: Mood; style: number; side: "left" | "right"; skin: string; clipId: string }) {
  const lid = LIDS[mood]
  const open = lid.open * (style === 3 ? 0.8 : 1)
  const outline = `M${centre - 12} ${EYE_LINE}C${centre - 7} ${EYE_LINE - open - 2} ${centre + 7} ${EYE_LINE - open - 2} ${centre + 12} ${EYE_LINE}C${centre + 7} ${EYE_LINE + open} ${centre - 7} ${EYE_LINE + open} ${centre - 12} ${EYE_LINE}Z`
  const [start, end] = lid[side]
  const lidLine = lid.lidLine ? `M${centre - 12} ${EYE_LINE + start}L${centre + 12} ${EYE_LINE + end}` : ""
  return (
    <g>
      <clipPath id={clipId}>
        <path d={outline} />
      </clipPath>
      <path d={outline} fill="#fbf6ee" />
      <g clipPath={`url(#${clipId})`}>
        <circle cx={centre + lid.look[0]} cy={EYE_LINE + lid.look[1]} r={lid.pupil} fill={INK} />
        <path d={`M${centre - 13} ${EYE_LINE - 12}H${centre + 13}V${EYE_LINE + end}L${centre - 13} ${EYE_LINE + start}Z`} fill={skin} />
      </g>
      <path d={lidLine} {...LINE} strokeWidth={3.4} />
      <path d={outline} fill="none" {...LINE} strokeWidth={2} />
      <path d={EYE_MARKS[style](centre, side === "left" ? -1 : 1)} fill="none" {...LINE} strokeWidth={1.5} />
    </g>
  )
}

/** Curly hair: overlapping rings that read as one cloud. */
function Curls({ tone }: { tone: string }) {
  const rings = Array.from({ length: 13 }, (_, step) => {
    const angle = Math.PI * (0.92 + (step / 12) * 1.16)
    return { cx: 60 + Math.cos(angle) * 36, cy: 50 + Math.sin(angle) * 38, r: step % 2 ? 10 : 11.5 }
  })
  return (
    <g>
      {rings.map((ring) => <circle key={ring.cx} {...ring} fill={INK} stroke={INK} strokeWidth={5.2} />)}
      {rings.map((ring) => <circle key={ring.cx} {...ring} fill={tone} />)}
      {rings.map((ring) => <path key={ring.cx} d={`M${ring.cx - 4} ${ring.cy + 1}c1 -4 6 -4 6 0`} fill="none" {...LINE} strokeWidth={1.4} />)}
    </g>
  )
}

/** Short spiky hair along the top of the head. */
function Spikes() {
  const spikes = Array.from({ length: 17 }, (_, step) => {
    const angle = Math.PI * (1.18 + (step / 16) * 0.64)
    return `M${60 + Math.cos(angle) * 28} ${56 + Math.sin(angle) * 40}l${Math.cos(angle) * 6} ${Math.sin(angle) * 10}`
  })
  return <path d={spikes.join("")} fill="none" {...LINE} strokeWidth={2} />
}

/** The hair over the head: a front piece, curls, or spikes. */
function HairFront({ hair, tone }: { hair: Hair; tone: string }) {
  if (hair.curls) return <Curls tone={tone} />
  if (hair.spikes) return <Spikes />
  return <path d={hair.front ?? ""} fill={tone} {...LINE} />
}

/** Ears, with earrings for some hairstyles. */
function Ears({ left, skin, earrings }: { left: number; skin: string; earrings?: boolean }) {
  const right = 120 - left
  return (
    <>
      <path d={`M${left} 50C${left - 11} 47 ${left - 12} 72 ${left} 73M${right} 50C${right + 11} 47 ${right + 12} 72 ${right} 73`} fill={skin} {...LINE} />
      {earrings && <path d={`M${left - 4} 75a4 4 0 1 0 0.1 0M${right + 4} 75a4 4 0 1 0 0.1 0`} fill="#fbf6ee" {...LINE} strokeWidth={1.8} />}
    </>
  )
}

/** Shoulders, neck, and collar for the bust pose. */
function Shoulders({ tone, skin, clothes }: { tone: string; skin: string; clothes: { d: string; fill: string }[] }) {
  return (
    <>
      <path d="M51 92V116H69V92" fill={skin} {...LINE} />
      <path d="M20 135C22 123 33 115 46 112H74C87 115 98 123 100 135Z" fill={tone} {...LINE} />
      <g transform="translate(0 4)">
        {clothes.map((shape) => <path key={shape.d} d={shape.d} fill={shape.fill} {...LINE} strokeWidth={2.2} />)}
      </g>
    </>
  )
}

/** Two hands gripping an edge, for the peek pose. */
function Hands({ skin }: { skin: string }) {
  const finger = "a4 4 0 0 1 -8 0"
  const hand = `c3 -6 29 -6 32 0v10${finger.repeat(4)}z`
  const knuckles = [20, 28, 36, 84, 92, 100].map((across) => `M${across} 99v7`).join("")
  return (
    <>
      <path d={`M12 96${hand}M76 96${hand}`} fill={skin} {...LINE} />
      <path d={knuckles} fill="none" {...LINE} strokeWidth={1.8} />
    </>
  )
}

type Parts = ReturnType<typeof pickParts>

/** The drawn head, with shoulders for the bust pose. */
function Drawing({ parts, mood, pose, id, ...props }: React.ComponentProps<"svg"> & { parts: Parts; mood: Mood; pose: Pose; id: string }) {
  const mouth = MOUTHS[mood]
  return (
    <svg viewBox={VIEW_BOXES[pose]} aria-hidden data-slot="face" {...props}>
      <PaperCut id={`${id}-paper`} grain={parts.grain} />
      <g filter={`url(#${id}-paper)`}>
        <path d={parts.hair.back ?? ""} fill={parts.hairTone} {...LINE} />
        {pose === "bust" && <Shoulders tone={parts.clothTone} skin={parts.skin} clothes={parts.clothes} />}
        <Ears left={parts.head.ear} skin={parts.skin} earrings={parts.hair.earrings} />
        <path d={parts.head.path} fill={parts.skin} {...LINE} />
        <Eye centre={46} mood={mood} style={parts.eyeStyle} side="left" skin={parts.skin} clipId={`${id}-left`} />
        <Eye centre={74} mood={mood} style={parts.eyeStyle} side="right" skin={parts.skin} clipId={`${id}-right`} />
        <path d={BROWS[mood]} fill="none" {...LINE} strokeWidth={parts.browWidth} />
        <path d={parts.nose} fill="none" {...LINE} strokeWidth={2.4} />
        <path d={mouth.path} fill={mouth.fill} {...LINE} strokeWidth={2.6} />
        <HairFront hair={parts.hair} tone={parts.hairTone} />
        <path d={parts.glasses} fill="none" {...LINE} strokeWidth={3.2} />
      </g>
    </svg>
  )
}

/** A seeded paper face; peek puts the head behind paper, hands front. */
function Face({
  seed = 0,
  mood = "bored",
  pose = "bust",
  className,
  ...props
}: React.ComponentProps<"svg"> & { seed?: string | number; mood?: Mood; pose?: Pose }) {
  const parts = pickParts(seed)
  const id = `ms-face-${String(seed).replace(/[^\w-]/g, "")}-${mood}-${pose}`
  if (pose === "bust") {
    return <Drawing parts={parts} mood={mood} pose={pose} id={id} className={classNames("block", className)} {...props} />
  }
  return (
    <span data-slot="face-peek" className={classNames("relative block", className)}>
      <Drawing parts={parts} mood={mood} pose={pose} id={id} className="relative z-[-3] block" {...props} />
      <svg viewBox={VIEW_BOXES.peek} aria-hidden className="absolute inset-0 z-[1]">
        <PaperCut id={`${id}-hands`} grain={parts.grain} />
        <g filter={`url(#${id}-hands)`}>
          <Hands skin={parts.skin} />
        </g>
      </svg>
    </span>
  )
}

export { Face, MOODS }
export type { Mood, Pose }
