const LEGEND_ITEMS = [
  ["bg-exam-unanswered border border-border", "Unanswered"],
  ["bg-exam-answered", "Answered"],
  ["bg-exam-flagged", "Flagged"],
  ["bg-exam-active", "Current"],
];

export function StatusLegend() {
  return (
    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-caption text-muted-fg">
      {LEGEND_ITEMS.map(([cls, label]) => (
        <li key={label} className="flex items-center gap-1.5">
          <span
            className={`h-3.5 w-3.5 rounded-[4px] ${cls}`}
            aria-hidden="true"
          />
          {label}
        </li>
      ))}
    </ul>
  );
}
