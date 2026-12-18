import { memo } from "react";
import { Flag } from "lucide-react";

/** Pure question card — memoized so timer ticks never re-render it. */
const QuestionView = memo(function QuestionView({
  question,
  flagged,
  selectedOptionIds,
  onChoose,
  onToggleFlag,
}) {
  const promptLines = question.prompt.trim().split("\n");
  const questionText =
    promptLines.length > 1
      ? promptLines[promptLines.length - 1]
      : question.prompt;
  const stimulus =
    promptLines.length > 1
      ? promptLines
          .slice(0, -1)
          .join("\n")
          .replace(/^\(Listening transcript\)\s*/, "")
      : null;

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 pb-32 md:px-0 md:pb-36 lg:mx-0 lg:max-w-none lg:pb-40 lg:pt-0">
      <article className="overflow-hidden rounded-card border border-border bg-card shadow-sm">
        <div className="p-5 md:p-7">
          {stimulus && (
            <div className="mb-5 rounded-control border border-border bg-surface p-4 md:p-5">
              <p className="mb-2 text-caption font-bold uppercase tracking-wide text-muted-fg">
                {question.sectionId === "listening"
                  ? "Listening transcript"
                  : "Read the information"}
              </p>
              <p className="whitespace-pre-line text-small leading-relaxed text-fg md:text-body">
                {stimulus}
              </p>
            </div>
          )}

          <h1 className="whitespace-pre-line text-jp font-semibold leading-[1.8]">
            {questionText}
          </h1>
          <p
            id="select-hint"
            className="mt-5 text-caption font-semibold text-muted-fg"
          >
            Select one answer
          </p>

          <div
            role="radiogroup"
            aria-label="Answer options"
            aria-describedby="select-hint"
            className="mt-2 grid gap-2.5"
          >
            {question.options.map((option, index) => {
              const selected = selectedOptionIds.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChoose(option.id)}
                  className={`group flex min-h-14 w-full items-center gap-3 rounded-control border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    selected
                      ? "border-answer-selected bg-answer-selected/8"
                      : "border-border bg-card hover:border-primary/40 hover:bg-muted/50"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-control text-caption font-bold transition-colors ${
                      selected
                        ? "bg-answer-selected text-white"
                        : "bg-muted text-muted-fg group-hover:bg-accent group-hover:text-accent-fg"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span
                    className={`min-w-0 flex-1 text-small leading-relaxed ${
                      selected ? "font-semibold text-fg" : "text-fg"
                    }`}
                  >
                    {option.text}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-pill border ${
                      selected
                        ? "border-answer-selected bg-answer-selected text-white"
                        : "border-border bg-card"
                    }`}
                  >
                    {selected && (
                      <span className="h-1.5 w-1.5 rounded-pill bg-current" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleFlag}
            aria-pressed={flagged}
            className={`mt-5 inline-flex h-10 items-center gap-2 rounded-control px-3 text-caption font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
              flagged
                ? "bg-warning/20 text-warning-fg"
                : "text-muted-fg hover:bg-muted hover:text-fg"
            }`}
          >
            <Flag size={15} aria-hidden="true" />
            {flagged ? "Remove flag" : "Mark for review"}
          </button>
        </div>
      </article>
    </main>
  );
});

export default QuestionView;
