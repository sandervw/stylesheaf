/** The marks a printer leaves in a proof's margins. */
const GREYS = [0.06, 0.14, 0.24, 0.36, 0.5, 0.64, 0.8, 0.95];

/** A printer's registration target. */
export function Registration() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-6 text-pf-ink">
      <circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M12 0v24M0 12h24" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

/** A printer's grey step bar. */
export function ColourBar() {
  return (
    <div aria-hidden className="flex border border-pf-ink/60">
      {GREYS.map((grey) => (
        <span key={grey} className="h-3 w-5" style={{ background: `rgb(27 24 21 / ${grey})` }} />
      ))}
    </div>
  );
}
