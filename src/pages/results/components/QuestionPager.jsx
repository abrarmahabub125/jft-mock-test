/** Numbered pager to jump between questions in the review. */
export default function QuestionPager({ total, index, statuses, onSelect }) {
  return (
    <div
      className="mt-3 flex gap-2 overflow-x-auto pb-1"
      role="tablist"
      aria-label="Jump to question"
    >
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === index}
          aria-label={`Question ${i + 1}: ${statuses[i]}`}
          onClick={() => onSelect(i)}
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-control border text-small font-semibold ${
            i === index
              ? "border-primary bg-primary text-primary-fg"
              : "border-border bg-card text-muted-fg hover:bg-muted"
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
