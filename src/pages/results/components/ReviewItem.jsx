import { CheckCircle2, XCircle, CircleDashed } from "lucide-react";

const STATUS_META = {
  correct: {
    icon: (
      <CheckCircle2 size={18} className="text-success" aria-hidden="true" />
    ),
    label: "Correct",
    cls: "border-success/40",
  },
  incorrect: {
    icon: <XCircle size={18} className="text-destructive" aria-hidden="true" />,
    label: "Incorrect",
    cls: "border-destructive/40",
  },
  unanswered: {
    icon: (
      <CircleDashed size={18} className="text-muted-fg" aria-hidden="true" />
    ),
    label: "Unanswered",
    cls: "border-border",
  },
};

/** Single reviewed question card with option states and explanation. */
export default function ReviewItem({ exam, result, index }) {
  const question = exam.questions[index];
  const qr = result.questionResults[index];
  const correctIds = new Set(qr.correctOptionIds);
  const statusMeta = STATUS_META[qr.status] ?? STATUS_META.unanswered;

  return (
    <li className={`rounded-card border-2 bg-card p-5 ${statusMeta.cls}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-caption font-semibold uppercase tracking-wide text-muted-fg">
          Question {index + 1} ·{" "}
          {exam.sections.find((s) => s.id === question.sectionId)?.title}
        </p>
        <span className="inline-flex items-center gap-1.5 text-caption font-semibold">
          {statusMeta.icon} {statusMeta.label}
        </span>
      </div>
      <h2 className="mt-2 text-jp font-medium">{question.prompt}</h2>

      <ul className="mt-4 grid gap-2">
        {question.options.map((opt, i) => {
          const selected = qr.selectedOptionIds.includes(opt.id);
          const correct = correctIds.has(opt.id);
          return (
            <li
              key={opt.id}
              className={`flex items-start gap-2 rounded-control border px-3 py-2.5 text-small ${
                correct
                  ? "border-success/50 bg-success/10"
                  : selected
                    ? "border-destructive/50 bg-destructive/10"
                    : "border-border"
              }`}
            >
              <span className="font-semibold">
                {String.fromCharCode(65 + i)}.
              </span>
              <span className="min-w-0">{opt.text}</span>
              <span className="ml-auto shrink-0 text-caption font-semibold">
                {correct && "Correct answer"}
                {!correct && selected && "Your answer"}
              </span>
            </li>
          );
        })}
      </ul>

      {qr.explanation && (
        <div className="mt-4 rounded-control bg-muted px-4 py-3">
          <h3 className="text-caption font-semibold uppercase tracking-wide text-muted-fg">
            Explanation
          </h3>
          <p className="mt-1 text-jp">{qr.explanation}</p>
        </div>
      )}
    </li>
  );
}
