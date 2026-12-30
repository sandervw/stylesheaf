import { cn as classNames } from "@/lib/utils"

type EmblemProps = { className?: string }

/** A star with eight long arms. */
function Burst({ className }: EmblemProps) {
  return (
    <svg aria-hidden viewBox="-50 -50 100 100" className={classNames("shrink-0 fill-current", className)}>
      <path d="M0-49L2.4-5.9 15.2-15.2 5.9-2.4 37 0 5.9 2.4 15.2 15.2 2.4 5.9 0 49-2.4 5.9-15.2 15.2-5.9 2.4-37 0-5.9-2.4-15.2-15.2-2.4-5.9Z" />
    </svg>
  )
}

/** Three orbits with a ball on each. */
function Atom({ className }: EmblemProps) {
  return (
    <svg aria-hidden viewBox="-50 -50 100 100" className={classNames("gk-atom shrink-0 overflow-visible fill-none stroke-current", className)}>
      <g strokeWidth="2.2">
        <ellipse rx="46" ry="16" transform="rotate(4)" />
        <ellipse rx="46" ry="16" transform="rotate(63)" />
        <ellipse rx="46" ry="16" transform="rotate(118)" />
      </g>
      <g stroke="none">
        <circle cx="-22" cy="-39" r="7.5" className="fill-gk-coral" />
        <circle cx="45" cy="-3" r="7.5" className="fill-gk-gold" />
        <circle cx="-20" cy="40" r="7" className="fill-gk-turquoise" />
      </g>
    </svg>
  )
}

/** A round head with sharp streaks fanning up behind it. */
function Comet({ className }: EmblemProps) {
  return (
    <svg aria-hidden viewBox="0 0 200 72" className={classNames("shrink-0 overflow-visible", className)}>
      <path
        className="fill-gk-ink"
        d="M8 40C24 22 52 8 96 2C80 8 66 14 56 20C84 10 116 5 152 3C122 9 92 17 70 26C108 14 150 8 198 8C152 13 112 22 80 33C104 29 126 28 150 29C124 33 100 38 78 43C100 43 122 45 142 48C114 49 88 51 64 55C82 57 96 59 110 62C84 63 60 64 34 66Z"
      />
      <circle cx="24" cy="48" r="20" strokeWidth="2" className="fill-gk-paper stroke-gk-ink" />
    </svg>
  )
}

/** A finned rocket, nose up to the right. */
function Rocket({ className }: EmblemProps) {
  return (
    <svg aria-hidden viewBox="0 0 160 84" className={classNames("shrink-0 overflow-visible stroke-gk-ink", className)} strokeWidth="2" strokeLinejoin="round">
      <g transform="rotate(-17 80 42)">
        <path className="fill-gk-coral" d="M44 28C32 10 14 4 0 8C12 14 20 22 24 34ZM44 56C32 74 14 80 0 76C12 70 20 62 24 50Z" />
        <path className="fill-gk-ink" d="M18 34H30V50H18Z" />
        <path className="fill-gk-paper" d="M28 30C54 16 104 16 156 42C104 68 54 68 28 54Z" />
        <path className="fill-gk-coral" d="M122 28C134 32 145 37 156 42C145 47 134 52 122 56C126 47 126 37 122 28Z" />
        <g className="fill-gk-ink" stroke="none">
          <circle cx="62" cy="42" r="6" />
          <circle cx="82" cy="42" r="6" />
          <circle cx="102" cy="42" r="6" />
        </g>
      </g>
    </svg>
  )
}

/** A short arrow pointing down, printed cream with a black line. */
function Arrow({ className }: EmblemProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 32" className={classNames("fill-gk-paper stroke-gk-ink", className)} strokeWidth="2.5" strokeLinejoin="round">
      <path d="M8.5 1V16L2 14 12 30 22 14 15.5 16V1Z" />
    </svg>
  )
}

/** One long brush stroke under a name. */
function Swoosh({ className }: EmblemProps) {
  return (
    <svg aria-hidden viewBox="0 0 200 20" preserveAspectRatio="none" className={classNames("fill-current", className)}>
      <path d="M0 20C52 6 116 0 200 3C122 5 62 11 0 20Z" />
    </svg>
  )
}

export { Arrow, Atom, Burst, Comet, Rocket, Swoosh }
