import { formatDuration } from "../../../utils/formatters";

const OUTCOMES = [
  ["Correct", "correct", "bg-success"],
  ["Incorrect", "incorrect", "bg-destructive"],
  ["Skipped", "unanswered", "bg-border"],
];

export default function SummaryBar({ result }) {
  return (
    <div className="w-full">
      {/* Outcome bar */}
      <div
        className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-pill bg-muted"
        role="img"
        aria-label={`${result.correct} correct, ${result.incorrect} incorrect, ${result.unanswered} unanswered`}
      >
        {result.correct > 0 && (
          <div
            className="rounded-l-pill bg-success"
            style={{
              width: `${(result.correct / result.totalQuestions) * 100}%`,
            }}
          />
        )}
        {result.incorrect > 0 && (
          <div
            className="bg-destructive"
            style={{
              width: `${(result.incorrect / result.totalQuestions) * 100}%`,
            }}
          />
        )}
        {result.unanswered > 0 && (
          <div
            className="rounded-r-pill bg-border"
            style={{
              width: `${(result.unanswered / result.totalQuestions) * 100}%`,
            }}
          />
        )}
      </div>

      {/* Legend */}
      <ul className="mt-3 flex flex-wrap items-center w-full gap-x-4 gap-y-1">
        {OUTCOMES.map(([label, key, color]) => (
          <li
            key={key}
            className="inline-flex items-center gap-1.5 text-caption text-muted-fg"
          >
            <span
              className={`h-2 w-2 rounded-pill ${color}`}
              aria-hidden="true"
            />
            {label}
            <span className="font-bold tabular-nums text-fg">
              {result[key]}
            </span>
          </li>
        ))}
      </ul>

      {/* Meta rows */}
      <dl className="mt-4 grid grid-cols-1 w-full gap-x-4 gap-y-2 border-t border-border pt-4 text-xs">
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted-fg">Answered</dt>
          <dd className="font-semibold tabular-nums text-right">
            {result.answered}/{result.totalQuestions}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted-fg">Points</dt>
          <dd className="font-semibold tabular-nums text-right">
            {result.earnedPoints}/{result.maximumPoints}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="text-muted-fg">Time used</dt>
          <dd className="font-semibold tabular-nums text-right">
            {formatDuration(result.timeUsedSeconds)}
          </dd>
        </div>
      </dl>
    </div>
  );
}
