const TEST_FILTERS = [
  { id: "all", label: "All" },
  { id: "not-started", label: "New" },
  { id: "in-progress", label: "Active" },
  { id: "completed", label: "Done" },
];

export default function TestFilters({ filter, onFilterChange, totalCount }) {
  return (
    <div className="sticky top-[var(--layout-header-h)] z-20 -mx-4 mb-5 flex items-center justify-between gap-3 bg-bg/95 px-4 py-3 backdrop-blur">
      <div
        role="tablist"
        aria-label="Filter tests"
        className="flex min-w-0 gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-2"
      >
        {TEST_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            onClick={() => onFilterChange(f.id)}
            className={`h-9 shrink-0 rounded-pill px-3 text-caption font-semibold transition-colors duration-150 sm:px-4 ${
              filter === f.id
                ? "bg-primary text-primary-fg shadow-sm"
                : "border border-border bg-card text-muted-fg"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p
        className="shrink-0 text-caption font-semibold text-muted-fg"
        aria-live="polite"
      >
        {totalCount} {totalCount === 1 ? "test" : "tests"}
      </p>
    </div>
  );
}
