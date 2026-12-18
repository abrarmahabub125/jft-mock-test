import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import PageLoading from "../../components/ui/PageLoading";
import BackLink from "../../components/common/BackLink";
import { usePracticeBank } from "./usePracticeBank";
import { SKILL_IDS, skill } from "../../utils/skillMeta";
import { SKILL_ICONS } from "../../utils/skillIcons";

export default function PracticeCategoryPage() {
  const { category } = useParams();
  const meta = SKILL_IDS.includes(category) ? skill(category) : null;
  const bank = usePracticeBank();

  const items = useMemo(
    () => (bank ? bank.filter((i) => i.question.sectionId === category) : null),
    [bank, category],
  );

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null); // option id | null
  const [score, setScore] = useState({ attempted: 0, correct: 0 });

  // Keep the active dot visible as the user navigates forward/back.
  const dotsRef = useRef(null);
  useEffect(() => {
    dotsRef.current
      ?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  // Reset drill state when the category changes.
  const [lastCategory, setLastCategory] = useState(category);
  if (category !== lastCategory) {
    setLastCategory(category);
    setIndex(0);
    setPicked(null);
    setScore({ attempted: 0, correct: 0 });
  }

  if (!meta) {
    return (
      <EmptyState
        title="Unknown practice category"
        description="Pick a skill area from the practice hub."
        action={
          <Link
            to="/practice"
            className="text-small font-semibold text-primary underline"
          >
            Back to practice hub
          </Link>
        }
      />
    );
  }

  if (!items) return <PageLoading label="Loading practice items…" />;

  if (items.length === 0) {
    return (
      <div className="mx-auto w-full max-w-3xl">
        <BackLink to="/practice" className="h-auto!">
          Practice hub
        </BackLink>
        <div className="mt-6">
          <EmptyState
            title="No questions yet"
            description="This category has no items in the library."
          />
        </div>
      </div>
    );
  }

  const current = items[index % items.length];
  const q = current.question;
  const Icon = SKILL_ICONS[category];
  const answered = picked !== null;
  const isCorrect =
    picked !== null && current.correctOptionIds.includes(picked);
  const pct =
    score.attempted > 0
      ? Math.round((score.correct / score.attempted) * 100)
      : null;

  function choose(optionId) {
    if (answered) return;
    setPicked(optionId);
    setScore((s) => ({
      attempted: s.attempted + 1,
      correct:
        s.correct + (current.correctOptionIds.includes(optionId) ? 1 : 0),
    }));
  }

  function next() {
    setIndex((i) => (i + 1) % items.length);
    setPicked(null);
  }

  function prev() {
    setIndex((i) => (i - 1 + items.length) % items.length);
    setPicked(null);
  }

  function restart() {
    setIndex(0);
    setPicked(null);
    setScore({ attempted: 0, correct: 0 });
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <BackLink to="/practice" className="h-auto!">
        Practice hub
      </BackLink>

      {/* Category header card */}
      <div className="mt-2 flex items-center gap-3 rounded-card border border-border bg-card p-4">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-control ${meta.soft}`}
        >
          <Icon size={20} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-card-title font-bold">{meta.label}</h1>
          <p className="text-caption text-muted-fg">
            Question {index + 1} of {items.length} · from {current.test}
          </p>
        </div>
        {pct !== null && (
          <span
            className={`shrink-0 rounded-pill px-2.5 py-1 text-caption font-bold tabular-nums ${
              isCorrect !== null && !answered
                ? "bg-muted text-muted-fg"
                : pct >= 70
                  ? "bg-success/15 text-success"
                  : pct >= 40
                    ? "bg-warning/25 text-warning-fg"
                    : "bg-destructive/12 text-destructive"
            }`}
          >
            {score.correct}/{score.attempted}
          </span>
        )}
      </div>

      {/* Drill card */}
      <div className="mt-4 rounded-card border border-border bg-card p-5 shadow-sm">
        <p className="text-jp font-medium">{q.prompt}</p>

        <ul
          className="mt-4 grid gap-2"
          role="group"
          aria-label="Answer choices"
        >
          {q.options.map((o, i) => {
            const optionId = o.id;
            const correct = current.correctOptionIds.includes(optionId);
            const chosen = picked === optionId;

            let tone =
              "border-border bg-card hover:border-primary/40 hover:bg-primary/5";
            let StateIcon = null;
            if (answered) {
              if (correct) {
                tone = "border-success/50 bg-success/10";
                StateIcon = CheckCircle2;
              } else if (chosen) {
                tone = "border-destructive/50 bg-destructive/10";
                StateIcon = XCircle;
              } else {
                tone = "border-border bg-card opacity-60";
              }
            }

            return (
              <li key={optionId}>
                <button
                  type="button"
                  onClick={() => choose(optionId)}
                  disabled={answered}
                  aria-pressed={chosen}
                  className={`flex w-full items-center gap-3 rounded-control border p-3 text-left transition-colors duration-150 disabled:cursor-default ${tone}`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-pill text-caption font-bold ${
                      answered && correct
                        ? "bg-success text-success-fg"
                        : answered && chosen
                          ? "bg-destructive text-destructive-fg"
                          : "bg-muted text-muted-fg"
                    }`}
                    aria-hidden="true"
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="min-w-0 flex-1 text-small font-medium">
                    {o.text}
                  </span>
                  {StateIcon && (
                    <StateIcon
                      size={18}
                      aria-hidden="true"
                      className={
                        correct ? "text-success" : "shrink-0 text-destructive"
                      }
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Feedback */}
        {answered && (
          <div
            role="status"
            className={`mt-4 rounded-control border p-3.5 ${
              isCorrect
                ? "border-success/40 bg-success/10"
                : "border-destructive/40 bg-destructive/10"
            }`}
          >
            <p
              className={`flex items-center gap-1.5 text-small font-bold ${
                isCorrect ? "text-success" : "text-destructive"
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" /> Correct — nicely
                  done
                </>
              ) : (
                <>
                  <XCircle size={16} aria-hidden="true" /> Not quite
                </>
              )}
            </p>
            {current.explanation && (
              <p className="mt-1.5 text-caption text-muted-fg">
                {current.explanation}
              </p>
            )}
          </div>
        )}

        {/* Controls */}
        <div className="mt-5 flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={prev}
            className="grid h-10 w-10 place-items-center rounded-control border border-border bg-card text-muted-fg transition-colors duration-150 hover:bg-muted"
            aria-label="Previous question"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          {/* Progress dots — one per item, scrollable so nothing is unreachable */}
          <nav
            ref={dotsRef}
            className="flex flex-1 items-center justify-start gap-1 overflow-x-auto py-1 [scrollbar-width:none]"
            aria-label="Question position"
          >
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setIndex(i);
                  setPicked(null);
                }}
                aria-label={`Go to question ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-1.5 shrink-0 rounded-pill transition-all duration-200 ${
                  i === index
                    ? `w-5 ${meta.bar}`
                    : "w-1.5 bg-muted hover:bg-border"
                }`}
              />
            ))}
          </nav>

          {answered ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex h-10 items-center gap-1.5 rounded-control bg-primary px-4 text-small font-bold text-primary-fg transition-transform duration-150 active:scale-[0.98]"
            >
              Next <ArrowRight size={15} aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={next}
              className="grid h-10 w-10 place-items-center rounded-control border border-border bg-card text-muted-fg transition-colors duration-150 hover:bg-muted"
              aria-label="Skip question"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Footer actions */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-1.5 text-caption font-semibold text-muted-fg transition-colors duration-150 hover:text-primary"
        >
          <RotateCcw size={14} aria-hidden="true" /> Restart drill
        </button>
        <Link
          to={`/mock-tests/${current.testId}`}
          className="inline-flex items-center gap-1 text-caption font-semibold text-primary"
        >
          Practice in timed test <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
