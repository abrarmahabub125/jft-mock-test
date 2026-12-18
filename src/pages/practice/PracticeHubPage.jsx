import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Flame,
  Layers,
  Sparkles,
} from "lucide-react";
import PageLoading from "../../components/ui/PageLoading";
import { skill, skillTone } from "../../utils/skillMeta";
import { SKILL_ICONS } from "../../utils/skillIcons";
import { PRACTICE_CATEGORIES } from "../../constants/practiceCategories";
import { usePracticeBank, countByCategory } from "./usePracticeBank";
import { useScoredAttempts } from "../../hooks/useScoredAttempts";

export default function PracticeHubPage() {
  const bank = usePracticeBank();
  const attempts = useScoredAttempts();

  if (!bank) return <PageLoading label="Loading practice library…" />;

  const counts = countByCategory(bank);
  const totalQuestions = bank.length;

  // Per-skill accuracy from scored attempts (same math as the dashboard).
  const skillStats = {};
  for (const { result } of attempts ?? []) {
    for (const section of result.sections) {
      const t = (skillStats[section.sectionId] ??= {
        earned: 0,
        max: 0,
        attempted: 0,
        correct: 0,
      });
      t.earned += section.earnedPoints;
      t.max += section.maximumPoints;
      t.correct += section.correct;
      t.attempted += section.correct + section.incorrect;
    }
  }

  // Hero: overall accuracy across all scored attempts.
  const heroMax = Object.values(skillStats).reduce((n, s) => n + s.max, 0);
  const heroEarned = Object.values(skillStats).reduce(
    (n, s) => n + s.earned,
    0,
  );
  const heroAccuracy =
    heroMax > 0 ? Math.round((heroEarned / heroMax) * 100) : null;

  // Weakest skill drives the hero's "focus next" suggestion.
  const ranked = PRACTICE_CATEGORIES.map(({ id }) => {
    const stat = skillStats[id];
    return {
      id,
      pct:
        stat && stat.max > 0
          ? Math.round((stat.earned / stat.max) * 100)
          : null,
    };
  }).sort((a, b) => (a.pct ?? 101) - (b.pct ?? 101));
  const weakest = ranked[0];

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Hero card */}
      <PracticeHero
        totalQuestions={totalQuestions}
        skillCount={PRACTICE_CATEGORIES.length}
        accuracy={heroAccuracy}
        attemptCount={attempts?.length ?? 0}
        weakest={weakest ? skill(weakest.id) : null}
        weakestPct={weakest?.pct ?? null}
      />

      <section aria-labelledby="skills-h" className="mt-10">
        <h2 id="skills-h" className="text-xl font-semibold tracking-wide">
          Choose a skill
        </h2>
        <p className="mt-0.5 text-sm text-muted-fg">
          Answer real questions and check yourself instantly.
        </p>

        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {PRACTICE_CATEGORIES.map(({ id, desc }) => {
            const meta = skill(id);
            const count = counts[id] ?? 0;
            const stat = skillStats[id];
            const pct =
              stat && stat.max > 0
                ? Math.round((stat.earned / stat.max) * 100)
                : null;

            return (
              <li key={id}>
                <SkillCard
                  id={id}
                  label={meta.label}
                  desc={desc}
                  count={count}
                  pct={pct}
                  soft={meta.soft}
                  text={meta.text}
                  bar={meta.bar}
                />
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

/**
 * Editorial hero: brand panel with overall accuracy, a focus-next
 * suggestion for the weakest skill, and quick stats.
 */
function PracticeHero({ totalQuestions, skillCount, weakest, weakestPct }) {
  return (
    <section
      aria-label="Practice overview"
      className="relative isolate overflow-hidden rounded-card bg-linear-to-br from-brand-from via-primary to-brand-to p-5 text-white shadow-md sm:p-7"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-20 h-56 w-56 rounded-full border border-white/10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -top-8 h-36 w-36 rounded-full border border-white/10"
      />

      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-pill bg-white/15 px-3 py-1.5 text-caption font-semibold tracking-wide backdrop-blur">
          <Sparkles size={14} strokeWidth={2.4} aria-hidden="true" />
          Practice Hub
        </p>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-md">
            <h1 className="text-page-title font-bold tracking-tight sm:text-display">
              Sharpen one skill at a time
            </h1>
            <p className="mt-2 text-small leading-relaxed text-white/85">
              Drill real JFT-Basic questions with instant feedback — no timer,
              no pressure.
            </p>
          </div>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          <li className="inline-flex items-center gap-2 rounded-control border border-white/15 bg-white/10 px-3.5 py-2 text-caption font-semibold backdrop-blur">
            <Database size={14} strokeWidth={2.4} aria-hidden="true" />
            {totalQuestions} questions
          </li>
          <li className="inline-flex items-center gap-2 rounded-control border border-white/15 bg-white/10 px-3.5 py-2 text-caption font-semibold backdrop-blur">
            <Layers size={14} strokeWidth={2.4} aria-hidden="true" />
            {skillCount} skills
          </li>
          {weakest && weakestPct !== null && (
            <li className="inline-flex items-center gap-2 rounded-control border border-white/15 bg-white/10 px-3.5 py-2 text-caption font-semibold backdrop-blur">
              <Flame size={14} strokeWidth={2.4} aria-hidden="true" />
              Focus: {weakest.short} ({weakestPct}%)
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

/**
 * Skill category card: skill-coloured edge, icon, stats row and
 * progress bar. Memoized — the hero's stats don't re-render it.
 */
function SkillCard({ id, label, count, pct, soft, text, bar }) {
  const Icon = SKILL_ICONS[id];

  return (
    <Link
      to={`/practice/${id}`}
      className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-card border border-border bg-card p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.99]"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform duration-200 group-hover:scale-105 ${soft}`}
        >
          <Icon size={20} aria-hidden="true" />
        </span>
        <div className="flex-1 text-left">
          <h3 className="text-card-title text-left font-bold leading-snug">
            {label}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border bg-surface text-muted-fg transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-fg"
        >
          <ArrowRight size={15} strokeWidth={2.4} />
        </span>
      </div>

      <div className="mt-auto flex items-center gap-2">
        <span
          className={`rounded-pill bg-muted px-2.5 py-1 text-caption font-medium tabular-nums ${text}`}
        >
          {count} questions
        </span>
        {pct !== null ? (
          <span
            className={`inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-caption font-medium tabular-nums ${skillTone(pct)}`}
          >
            <CheckCircle2 size={12} strokeWidth={2.4} aria-hidden="true" />
            {pct}% accuracy
          </span>
        ) : (
          <span className="rounded-pill bg-muted px-2.5 py-1 text-caption font-medium text-muted-fg">
            Not started
          </span>
        )}
      </div>

      {/* Progress bar */}
      <div
        className="h-1.5 overflow-hidden rounded-pill bg-muted"
        aria-hidden="true"
      >
        <div
          className={`h-full rounded-pill transition-[width] duration-300 ${bar}`}
          style={{ width: `${pct ?? 0}%` }}
        />
      </div>
    </Link>
  );
}
