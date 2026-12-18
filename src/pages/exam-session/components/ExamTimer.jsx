import { Timer as TimerIcon } from "lucide-react";
import { formatClock } from "../../../utils/formatters";

/**
 * Timer pill that floats on top of any surface (including the brand
 * gradient header). Turns red under 5 minutes.
 */
export function ExamTimer({ seconds }) {
  const warn = seconds <= 300;
  return (
    <div
      aria-live="off"
      className={`inline-flex h-9 shrink-0 items-center gap-2 rounded-control px-3 text-small font-bold tabular-nums transition-colors duration-300 ${
        warn
          ? "bg-destructive text-destructive-fg"
          : "bg-white/95 text-on-brand"
      }`}
    >
      <TimerIcon size={16} aria-hidden="true" />
      <span role="timer" aria-label={`Time remaining ${formatClock(seconds)}`}>
        {formatClock(seconds)}
      </span>
    </div>
  );
}
