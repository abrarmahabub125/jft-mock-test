import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  ListChecks,
  PlayCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import {
  loadExam,
  getLatestActiveAttempt,
  saveAttempt,
} from "../../services/examRepository";
import { startAttempt } from "../../utils/examEngine";
import { formatDate } from "../../utils/formatters";
import { skill } from "../../utils/skillMeta";
import { SKILL_ICONS } from "../../utils/skillIcons";

export default function TestDetailPage() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [activeAttempt, setActiveAttempt] = useState(null);

  useEffect(() => {
    loadExam(testId)
      .then(({ exam }) => {
        setData(exam);
        setActiveAttempt(getLatestActiveAttempt(testId));
      })
      .catch(() => setError(new Error("not-found")));
  }, [testId]);

  if (error) {
    return (
      <div className="py-10">
        <EmptyState
          title="Test not found"
          description="This mock test does not exist."
          action={
            <Link
              to="/mock-tests"
              className="text-small font-semibold text-primary underline"
            >
              Back to library
            </Link>
          }
        />
      </div>
    );
  }

  if (!data) {
    return <p className="py-10 text-small text-muted-fg">Loading test…</p>;
  }

  const startOrResume = () => {
    const attempt =
      activeAttempt ?? saveAttempt(startAttempt(data.id, data.durationMinutes));
    navigate(`/exam/${attempt.id}`);
  };

  return (
    <div className="mx-auto -mt-1 w-full max-w-5xl">
      <Link
        to="/mock-tests"
        className="inline-flex h-10 items-center gap-1 text-small font-medium text-muted-fg hover:text-fg"
      >
        <ArrowLeft size={16} aria-hidden="true" /> Back to library
      </Link>

      <header className="relative isolate mt-3 overflow-hidden rounded-card bg-linear-to-br from-brand-from via-primary to-brand-to p-5 text-white shadow-md sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-14 h-48 w-48 rounded-full border border-white/10"
        />
        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-pill bg-white/15 px-3 py-1.5 text-caption font-semibold tracking-wide backdrop-blur">
            <Sparkles size={14} aria-hidden="true" />
            Full-Length Practice Set
          </p>
          <h1 className="mt-4 text-display font-bold tracking-tight">
            {data.title}
          </h1>
          <p className="mt-2 max-w-2xl text-small leading-relaxed text-white/80">
            {data.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            <li className="inline-flex items-center gap-2 rounded-control border border-white/15 bg-white/10 px-3.5 py-2 text-caption font-semibold backdrop-blur">
              <Clock size={15} aria-hidden="true" />
              {data.durationMinutes} minutes
            </li>
            <li className="inline-flex items-center gap-2 rounded-control border border-white/15 bg-white/10 px-3.5 py-2 text-caption font-semibold backdrop-blur">
              <ListChecks size={15} aria-hidden="true" />
              {data.questions.length} questions
            </li>
            <li className="inline-flex items-center gap-2 rounded-control border border-white/15 bg-white/10 px-3.5 py-2 text-caption font-semibold backdrop-blur">
              12 questions per skill
            </li>
          </ul>
        </div>
      </header>

      <section aria-labelledby="sections-h" className="mt-7">
        <div>
          <h2 id="sections-h" className="text-xl font-semibold">
            Four skills, one complete test
          </h2>
          <p className="mt-1 text-sm text-muted-fg">
            You’ll answer 12 questions in each section.
          </p>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {data.sections.map((s) => {
            const meta = skill(s.id);
            const Icon = SKILL_ICONS[s.id];
            return (
              <li
                key={s.id}
                className="flex items-center gap-3 rounded-card border border-border bg-card p-4 shadow-sm"
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-control ${meta.soft}`}
                >
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-small font-bold">
                    {meta.label}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-pill px-3 py-1.5 text-caption font-bold tabular-nums ${meta.soft}`}
                >
                  {s.questionIds.length} questions
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="instr-h" className="mt-7">
        <h2 id="instr-h" className="text-section-title font-bold">
          Before you begin
        </h2>
        <ul className="mt-3 grid gap-2.5 rounded-card border border-border bg-card p-4 text-small text-muted-fg sm:grid-cols-2">
          {[
            `The ${data.durationMinutes}-minute timer starts when you begin and does not pause.`,
            "Choose one answer per question; you can change it before submitting.",
            "Flag questions and return to them using the navigator.",
            "Answers and explanations unlock after you submit.",
            "The test submits automatically when time runs out.",
            "Listening questions use transcripts in this prototype.",
          ].map((line) => (
            <li key={line} className="flex items-start gap-2.5">
              <span
                className="mt-1.5 h-2 w-2 shrink-0 rounded-pill bg-primary"
                aria-hidden="true"
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </section>

      {activeAttempt && (
        <p className="mt-5 flex items-center gap-2 rounded-card border border-warning/40 bg-warning/10 px-4 py-3 text-small font-medium text-warning-fg">
          <RotateCcw size={16} aria-hidden="true" />
          Attempt in progress — started {formatDate(activeAttempt.startedAt)}.
          You can resume it.
        </p>
      )}

      <div className="sticky bottom-4 mt-6">
        <button
          type="button"
          onClick={startOrResume}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-fg shadow-lg transition-transform duration-150 hover:brightness-105 active:scale-[0.99] sm:w-auto"
        >
          {activeAttempt ? (
            <>
              <RotateCcw size={16} strokeWidth={2.3} aria-hidden="true" />{" "}
              Resume attempt
            </>
          ) : (
            <>
              <PlayCircle size={16} strokeWidth={2.3} aria-hidden="true" />{" "}
              Start test
            </>
          )}
        </button>
      </div>
    </div>
  );
}
