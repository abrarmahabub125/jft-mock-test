/**
 * Four-section pagination indicator with clear active/completed/upcoming states.
 */
export default function SectionProgress({
  exam,
  nav,
  isCompleted,
  isAccessible,
}) {
  return (
    <nav aria-label="Exam sections" className="grid w-full grid-cols-4 gap-2">
      {exam.sections.map((section, index) => {
        const completed = isCompleted(index);
        const active = index === nav.sectionIndex;
        const locked = !completed && !isAccessible(index);
        const state = completed ? "completed" : active ? "active" : "locked";
        return (
          <div
            key={section.id}
            aria-current={active ? "step" : undefined}
            title={`${section.title} — ${state}`}
          >
            <div
              className={`h-1.5 w-full rounded-pill transition-colors duration-200 ${
                active
                  ? "bg-primary"
                  : completed
                    ? "bg-success/70"
                    : locked
                      ? "bg-muted"
                      : "bg-primary/25"
              }`}
            />
            <span
              className={`mt-1.5 hidden truncate text-caption font-medium md:block ${
                active
                  ? "text-primary"
                  : completed
                    ? "text-success"
                    : "text-muted-fg"
              }`}
            >
              {section.title}
            </span>
            <span className="sr-only">{section.title} — {state}</span>
          </div>
        );
      })}
    </nav>
  );
}
