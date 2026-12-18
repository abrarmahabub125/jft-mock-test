import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Play,
  TrendingUp,
} from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import SkillProgressCard from "../../components/ui/SkillProgressCard";
import { testManifest } from "../../services/examRepository";
import { useScoredAttempts } from "../../hooks/useScoredAttempts";
import { formatDate } from "../../utils/formatters";
import { skill } from "../../utils/skillMeta";
import StatTile from "./StatTile";

export default function DashboardPage() {
  const rows = useScoredAttempts();

  if (!rows)
    return <p className="py-10 text-small text-muted-fg">Loading dashboard…</p>;

  const attempts = rows.slice(0, 5);
  const sectionTotals = {};
  for (const { result } of attempts) {
    for (const section of result.sections) {
      const total = (sectionTotals[section.sectionId] ??= {
        earned: 0,
        max: 0,
      });
      total.earned += section.earnedPoints;
      total.max += section.maximumPoints;
    }
  }
  const skills = Object.entries(sectionTotals).map(([id, total]) => ({
    id,
    pct: total.max > 0 ? Math.round((total.earned / total.max) * 100) : 0,
  }));
  const avg = attempts.length
    ? Math.round(
        attempts.reduce(
          (total, attempt) => total + attempt.result.percentage,
          0,
        ) / attempts.length,
      )
    : 0;

  const weakest = [...skills].sort((a, b) => a.pct - b.pct)[0];

  return (
    <div className="mx-auto w-full max-w-6xl">
      {attempts.length === 0 ? (
        <>
          {/* Hero CTA for new learners */}
          <Link
            to="/mock-tests/jft-mock-01"
            className="block overflow-hidden rounded-card bg-linear-to-br from-brand-from to-brand-to p-5 text-white shadow-md transition-transform duration-150 active:scale-[0.99]"
          >
            <p className="text-caption font-semibold text-white/75">
              Start here
            </p>
            <p className="mt-1 text-section-title font-bold">
              Take your first mock test
            </p>
            <p className="mt-1 text-caption text-white/80">
              60 minutes · 48 questions across 4 skills
            </p>
            <span className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-control bg-white px-4 text-caption font-bold text-on-brand">
              <Play size={14} aria-hidden="true" /> Begin Mock Test 01
            </span>
          </Link>

          <div className="mt-6">
            <EmptyState
              icon={<ClipboardList size={32} aria-hidden="true" />}
              title="No attempts yet"
              description="Finish a mock test to unlock your score breakdown, skill averages and progress history."
            />
          </div>
        </>
      ) : (
        <>
          {/* Stat strip — grouped tiles, horizontal scroll on mobile */}
          <section
            aria-label="Your stats"
            className="-mx-4 grid grid-cols-1 gap-2.5 px-4 pb-1 sm:mx-0 sm:grid-cols-3 sm:px-0"
          >
            <StatTile
              label="Completed"
              value={rows.length}
              tone="text-primary"
            />
            <StatTile
              label="Avg score"
              value={`${avg}%`}
              tone="text-skill-reading"
              suffix={<TrendingUp size={14} />}
            />
            <StatTile
              label="In library"
              value={testManifest.tests.length}
              tone="text-skill-conversation"
            />
          </section>

          {/* Continue / weakest skill */}
          {weakest && (
            <Link
              to={`/practice/${weakest.id}`}
              className="mt-3 flex items-center gap-3.5 rounded-card border border-border bg-card p-4 shadow-sm transition-transform duration-150 active:scale-[0.99]"
            >
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-control text-small font-bold ${skill(weakest.id).soft}`}
              >
                {weakest.pct}%
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-caption font-medium tracking-wide text-muted-fg">
                  Focus next
                </p>
                <p className="mt-0.5 truncate text-small font-bold">
                  {skill(weakest.id).label}
                </p>
              </div>
              <ChevronRight
                size={20}
                className="shrink-0 text-muted-fg"
                aria-hidden="true"
              />
            </Link>
          )}

          {/* Skill performance with per-skill colour */}
          <section
            aria-labelledby="skills-h"
            className="mt-10 scroll-mt-[calc(var(--layout-header-h)+1rem)]"
          >
            <h2
              id="skills-h"
              className="text-section-title font-bold capitalize tracking-wide"
            >
              Skill Performance
            </h2>
            <ul className="mt-3.5 grid gap-3 md:grid-cols-2">
              {skills.map((s) => {
                const meta = skill(s.id);
                return (
                  <SkillProgressCard
                    key={s.id}
                    label={meta.label}
                    pct={s.pct}
                    dotClass={meta.dot}
                    barClass={meta.bar}
                  />
                );
              })}
            </ul>
          </section>

          {/* Recent attempts */}
          <section
            aria-labelledby="recent-h"
            className="mt-10 scroll-mt-[calc(var(--layout-header-h)+1rem)]"
          >
            <div className="flex items-center justify-between">
              <h2
                id="recent-h"
                className="text-section-title font-bold capitalize tracking-wide"
              >
                Recent attempts
              </h2>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1 text-caption font-semibold text-primary"
              >
                View all <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {attempts.slice(0, 4).map(({ attempt, result }) => {
                const test = testManifest.tests.find(
                  (t) => t.id === attempt.testId,
                );
                const good = result.percentage >= 60;
                return (
                  <li key={attempt.id}>
                    <Link
                      to={`/results/${attempt.id}`}
                      className="flex items-center gap-3.5 rounded-card border border-border bg-card px-4 py-3.5 transition-colors duration-150 active:bg-muted"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-small font-semibold">
                          {test?.title}
                        </p>
                        <p className="mt-0.5 font-medium text-caption text-muted-fg">
                          {formatDate(attempt.submittedAt)}
                        </p>
                      </div>
                      <span
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-pill text-caption font-bold tabular-nums ${
                          good
                            ? "bg-skill-reading/15 text-skill-reading"
                            : "bg-warning/20 text-warning-fg"
                        }`}
                      >
                        {result.percentage}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
