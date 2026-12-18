import { Link, useParams } from "react-router-dom";
import {
  CalendarDays,
  CheckCircle2,
  CircleDashed,
  Clock3,
  XCircle,
} from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import BackLink from "../../components/common/BackLink";
import PageLoading from "../../components/ui/PageLoading";
import SkillProgressCard from "../../components/ui/SkillProgressCard";
import { useScoredAttempt } from "../../hooks/useScoredAttempts";
import { formatDate } from "../../utils/formatters";
import { skill, skillTone } from "../../utils/skillMeta";
import ScoreRing from "./components/ScoreRing";
import ResultActions from "./components/ResultActions";
import SummaryBar from "./components/SummaryBar";

export default function ResultsPage() {
  const { attemptId } = useParams();
  const { data, missing } = useScoredAttempt(attemptId);

  if (missing) {
    return (
      <div className="py-10">
        <EmptyState
          title="Result not available"
          description="This attempt does not exist or has not been submitted."
          action={
            <Link
              to="/dashboard"
              className="text-small font-semibold text-primary underline"
            >
              Go to dashboard
            </Link>
          }
        />
      </div>
    );
  }

  if (!data) return <PageLoading label="Loading result…" />;

  const { exam, result } = data;
  const band =
    result.percentage >= 70
      ? "Good performance"
      : result.percentage >= 40
        ? "Keep practising"
        : "Needs more practice";

  return (
    <div className="mx-auto -mt-1 w-full max-w-5xl">
      <div className="mb-5 flex items-center justify-between gap-3">
        <BackLink to="/dashboard">Dashboard</BackLink>
        <span className="rounded-pill bg-muted px-2.5 py-1 text-caption font-semibold tracking-wide text-muted-fg">
          Practice report
        </span>
      </div>

      {/* Page header */}
      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="min-w-0">
          <h1 className="mt-1 text-xl font-bold tracking-tight">
            {exam.title}
          </h1>
        </div>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-fg">
          <li className="inline-flex items-center gap-1.5">
            <CalendarDays size={13} aria-hidden="true" />
            {formatDate(result.submittedAt)}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Clock3 size={13} aria-hidden="true" />
            {result.totalQuestions} questions · 4 skills
          </li>
        </ul>
      </header>

      {/* Score + summary */}
      <section
        aria-label="Overall score and question summary"
        className="mt-5 rounded-card border border-border bg-card p-4 shadow-sm sm:p-6"
      >
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
          <ScoreRing percentage={result.percentage} />
          <div className="w-full min-w-0 flex-1">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-caption font-medium tracking-wide text-muted-fg">
                  Overall
                </p>
                <p className="mt-0.5 text-sm font-medium text-fg">
                  {result.correct}
                  <span className="font-medium text-muted-fg">
                    {" "}
                    / {result.totalQuestions} correct
                  </span>
                </p>
              </div>
              <span
                className={`rounded-pill px-2.5 py-1.5 font-semibold text-xs ${
                  result.percentage >= 70
                    ? "bg-success/15 text-success"
                    : result.percentage >= 40
                      ? "bg-warning/15 text-warning"
                      : "bg-destructive/15 text-destructive"
                }`}
              >
                {band}
              </span>
            </div>
            <SummaryBar result={result} />
          </div>
        </div>
      </section>

      {/* Skill breakdown */}
      <section aria-labelledby="skills-h" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="skills-h" className="text-xl font-semibold">
              Skill breakdown
            </h2>
            <p className="mt-1 text-sm text-muted-fg">
              Where you’re strong and what to practise next.
            </p>
          </div>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {result.sections.map((section) => {
            const meta = skill(section.sectionId);
            return (
              <SkillProgressCard
                key={section.sectionId}
                label={meta.label}
                pct={section.percentage}
                dotClass={meta.dot}
                barClass={meta.bar}
                badge={
                  <span
                    className={`rounded-pill px-2.5 py-1 text-xs font-medium tabular-nums ${skillTone(section.percentage)}`}
                  >
                    {section.percentage}%
                  </span>
                }
              >
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted-fg">
                  <span className="inline-flex items-center gap-1 text-success">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    {section.correct} correct
                  </span>
                  <span className="inline-flex items-center gap-1 text-destructive">
                    <XCircle size={13} aria-hidden="true" />
                    {section.incorrect} incorrect
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CircleDashed size={13} aria-hidden="true" />
                    {section.unanswered} skipped
                  </span>
                  <span className="ml-auto font-semibold tabular-nums text-fg">
                    {section.earnedPoints}/{section.maximumPoints} pts
                  </span>
                </div>
              </SkillProgressCard>
            );
          })}
        </ul>
      </section>

      <ResultActions attemptId={result.attemptId} examId={exam.id} />
    </div>
  );
}
