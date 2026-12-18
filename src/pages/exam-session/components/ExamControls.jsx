import { ArrowLeft, ArrowRight, CheckCheck, Grid3X3, Send } from "lucide-react";

/**
 * Fixed exam footer, scoped to the ACTIVE section: section question tracker
 * (1–12 dots with answered fill), Previous / Navigator / Next buttons and a
 * "Finish section" action on the section's last question. On the exam's
 * final section it becomes the Submit button instead.
 */
export default function ExamControls({
  sectionQuestionIndex, // 0-based position within the section
  sectionTotal,
  sectionTitle,
  sectionAnsweredCount,
  sectionAnsweredMap, // per-section answered booleans (section positions)
  onJump,
  onPrevious,
  onNext,
  onOpenNav,
  onFinishSection,
}) {
  const isLastQuestion = sectionQuestionIndex === sectionTotal - 1;

  return (
    <div className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 shadow-[0_-8px_24px_var(--shadow-md)] backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[55rem] px-4 py-2 md:px-6">
        {/* Progress: current position + section bar with answered fill */}
        <div className="mb-1.5 flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-caption font-semibold">
            <span className="text-muted-fg">{sectionTitle}</span>
          </p>
          <p className="shrink-0 text-caption font-semibold tabular-nums text-muted-fg">
            Q {sectionQuestionIndex + 1}/{sectionTotal} · {sectionAnsweredCount}{" "}
            answered
          </p>
        </div>

        {/* Question tracker: one full-width segment per section question */}
        <div
          className="mb-3 flex w-full items-center gap-1"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={sectionTotal}
          aria-valuenow={sectionQuestionIndex + 1}
          aria-label={`Question ${sectionQuestionIndex + 1} of ${sectionTotal} in ${sectionTitle}, ${sectionAnsweredCount} answered`}
        >
          {Array.from({ length: sectionTotal }, (_, i) => {
            const answered = sectionAnsweredMap?.[i] ?? false;
            const isCurrent = i === sectionQuestionIndex;
            return (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => onJump?.(i)}
                className={`h-2 min-w-0 flex-1 rounded-pill transition-all duration-200 ${
                  isCurrent
                    ? "bg-primary"
                    : answered
                      ? "bg-primary/45 hover:bg-primary/70"
                      : "bg-muted hover:bg-border"
                }`}
              />
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex w-full items-center gap-3 md:justify-end md:gap-3">
          <button
            type="button"
            onClick={onPrevious}
            disabled={sectionQuestionIndex === 0}
            className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-control border border-border bg-card px-4 text-sm font-semibold leading-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40 md:flex-none"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Previous
          </button>

          <button
            type="button"
            onClick={onOpenNav}
            aria-label="Open question navigator"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border px-4 text-sm font-semibold leading-none transition-colors hover:bg-muted lg:hidden"
          >
            <Grid3X3 size={16} aria-hidden="true" />
            <span className="hidden md:inline">Navigator</span>
          </button>

          {isLastQuestion ? (
            <button
              type="button"
              onClick={onFinishSection}
              className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-control bg-primary px-5 text-sm font-bold leading-none text-primary-fg shadow-sm transition-opacity hover:opacity-90 md:flex-none"
            >
              <CheckCheck size={16} aria-hidden="true" /> Finish section
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-control bg-primary px-5 text-sm font-bold leading-none text-primary-fg shadow-sm transition-opacity hover:opacity-90 md:flex-none"
            >
              Next <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Submit-only footer shown when every section is completed. */
export function ExamSubmitControls({ onOpenNav, onSubmit }) {
  return (
    <div className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card/95 shadow-[0_-8px_24px_var(--shadow-md)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[55rem] items-center gap-3 px-4 py-2 md:justify-end md:px-6">
        <button
          type="button"
          onClick={onOpenNav}
          aria-label="Open question navigator"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border px-4 text-sm font-semibold leading-none transition-colors hover:bg-muted lg:hidden"
        >
          <Grid3X3 size={16} aria-hidden="true" />
          <span className="hidden md:inline">Navigator</span>
        </button>
        <button
          type="button"
          onClick={onSubmit}
          className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-success px-5 text-sm font-bold leading-none text-success-fg shadow-md transition-opacity hover:opacity-90 md:flex-none"
        >
          <Send size={16} aria-hidden="true" /> Submit exam
        </button>
      </div>
    </div>
  );
}
