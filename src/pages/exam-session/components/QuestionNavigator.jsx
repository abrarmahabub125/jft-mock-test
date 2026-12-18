import { Flag, ListChecks, X } from "lucide-react";
import { isAnswered, isFlagged } from "../../../utils/examEngine";
import { sectionQuestionIndices } from "../../../utils/sectionNavigation";
import { StatusLegend } from "./StatusLegend";

/**
 * Question navigator scoped to the ACTIVE section only: questions are
 * numbered 1–12 within the section and navigation into other (locked or
 * completed) sections is not offered at all.
 *
 * Layout: header row (icon + section title + answered summary + close),
 * a responsive 4-column grid of square question tiles with hover lift and
 * a small position caption under each number, then the status legend.
 */
export default function QuestionNavigator({
  exam,
  attempt,
  sectionIndex,
  current, // global index of the current question
  onJump,
  onClose,
  overlay = false,
}) {
  const section = exam.sections[sectionIndex];
  const indices = sectionQuestionIndices(exam, sectionIndex);
  const answeredCount = indices.filter((globalIndex) =>
    isAnswered(attempt, exam.questions[globalIndex].id),
  ).length;
  const totalCount = indices.length;
  const pct = totalCount ? Math.round((answeredCount / totalCount) * 100) : 0;

  return (
    <div
      role={overlay ? "dialog" : "navigation"}
      aria-label="Question navigator"
      aria-modal={overlay ? true : undefined}
      className={
        overlay
          ? "pb-safe fixed inset-x-0 bottom-0 z-40 max-h-[80svh] overflow-y-auto rounded-t-dialog border-t border-border bg-card px-4 pt-4 shadow-lg"
          : "rounded-card border border-border bg-card p-3.5 shadow-sm"
      }
    >
      {/* Header: section identity + answered summary */}
      <div className="mb-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex min-w-0 items-center gap-2 text-card-title font-semibold">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary"
            >
              <ListChecks size={17} />
            </span>
            <span className="min-w-0 truncate">{section.title}</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="size-8 shrink-0 inline-flex items-center justify-center rounded-full text-small font-medium text-muted-fg hover:bg-muted lg:hidden"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Answered summary + progress bar */}
        <div className="mt-3">
          <div className="mb-1 flex items-center justify-between text-caption font-semibold text-muted-fg">
            <span>
              {answeredCount} of {totalCount} answered
            </span>
            <span className="tabular-nums">{pct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-pill bg-muted">
            <div
              className="h-full rounded-pill bg-primary transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question tiles */}
      <div className="grid grid-cols-4 gap-2 md:grid-cols-6 md:gap-2.5 lg:grid-cols-3 lg:gap-2">
        {indices.map((globalIndex, position) => {
          const question = exam.questions[globalIndex];
          const answered = isAnswered(attempt, question.id);
          const flagged = isFlagged(attempt, question.id);
          const isCurrent = globalIndex === current;
          const label = `Question ${position + 1}: ${
            isCurrent ? "current, " : ""
          }${answered ? "answered" : "not answered"}${flagged ? ", flagged" : ""}`;
          return (
            <button
              key={question.id}
              type="button"
              onClick={() => {
                onJump(position);
                onClose();
              }}
              aria-label={label}
              aria-current={isCurrent ? "true" : undefined}
              className={`group relative flex aspect-square flex-col items-center text-base justify-center gap-0.5 rounded-control font-semibold transition-all duration-150 ${
                isCurrent
                  ? "bg-exam-active text-primary-fg"
                  : answered
                    ? "bg-exam-answered text-white hover:-translate-y-0.5 hover:shadow-md"
                    : "border border-border bg-exam-unanswered text-fg hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted hover:shadow-sm"
              } ${flagged ? "ring-1 ring-exam-flagged" : ""}`}
            >
              <span className="text-base leading-none">{position + 1}</span>

              {flagged && (
                <Flag
                  size={12}
                  aria-hidden="true"
                  className="absolute -right-1.5 -top-1.5 rounded-full bg-exam-flagged p-0.5 text-black shadow-sm"
                />
              )}
            </button>
          );
        })}
      </div>

      <StatusLegend />
    </div>
  );
}
