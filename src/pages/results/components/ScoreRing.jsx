/** Circular score gauge as a crisp SVG ring. Colour follows performance. */
export default function ScoreRing({ percentage }) {
  const good = percentage >= 60;
  const R = 58;
  const C = 2 * Math.PI * R;
  const dash = (Math.min(Math.max(percentage, 0), 100) / 100) * C;
  const color = good ? "var(--success)" : "var(--destructive)";

  return (
    <div
      className="relative grid h-40 w-40 shrink-0 place-items-center sm:h-44 sm:w-44"
      role="img"
      aria-label={`Practice score ${percentage} percent`}
    >
      <svg
        viewBox="0 0 128 128"
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="64"
          cy="64"
          r={R}
          fill="none"
          stroke="var(--muted)"
          strokeWidth="10"
        />
        <circle
          cx="64"
          cy="64"
          r={R}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${C - dash}`}
          style={{ transition: "stroke-dasharray 600ms ease-out" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <span
            className={`block text-3xl font-bold leading-none tracking-tight tabular-nums ${good ? "text-success" : "text-destructive"}`}
          >
            {percentage}
            <span className="text-2xl">%</span>
          </span>
          <span className="mt-1.5 block text-caption font-semibold uppercase tracking-wider text-muted-fg">
            Score
          </span>
        </div>
      </div>
    </div>
  );
}
