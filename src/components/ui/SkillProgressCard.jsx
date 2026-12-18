/**
 * Card with a labelled progress bar, used for skill breakdowns
 * (dashboard + results). `badge` and `children` are optional.
 */
import Card from "./Card";
import ProgressBar from "./ProgressBar";

export default function SkillProgressCard({
  label,
  pct,
  dotClass,
  barClass,
  badge,
  children,
}) {
  return (
    <Card as="li" className="p-4">
      <div className="flex items-center gap-2.5">
        <span
          className={`h-2.5 w-2.5 shrink-0 rounded-pill ${dotClass}`}
          aria-hidden="true"
        />
        <span className="min-w-0 flex-1 truncate text-small font-semibold text-fg">
          {label}
        </span>
        {badge}
      </div>
      <ProgressBar
        value={pct}
        label={label}
        barClassName={barClass}
        className="mt-3"
      />
      {children}
    </Card>
  );
}
