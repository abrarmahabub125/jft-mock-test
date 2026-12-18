import { useState } from "react";
import { BookOpenCheck, Clock3, Layers3, Sparkles } from "lucide-react";
import EmptyState from "../../components/ui/EmptyState";
import {
  testManifest,
  getLatestActiveAttempt,
  getLatestSubmittedAttempt,
} from "../../services/examRepository";
import MockTestCard from "./components/MockTestCard";
import TestFilters from "./components/TestFilters";

function statusOf(testId) {
  const activeAttempt = getLatestActiveAttempt(testId);
  if (activeAttempt) return { status: "in-progress" };
  const submittedAttempt = getLatestSubmittedAttempt(testId);
  if (submittedAttempt)
    return { status: "completed", attemptId: submittedAttempt.id };
  return { status: "not-started" };
}

export default function MockTestLibraryPage() {
  const [filter, setFilter] = useState("all");

  const tests = testManifest.tests
    .map((test) => ({ ...test, ...statusOf(test.id) }))
    .filter((t) => filter === "all" || t.status === filter);

  return (
    <div className="mx-auto -mt-1 w-full max-w-6xl">
      <header className="relative isolate overflow-hidden rounded-card bg-linear-to-br from-brand-from via-primary to-brand-to p-5 text-white shadow-md sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-20 h-64 w-64 rounded-full border border-white/10"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -top-10 h-44 w-44 rounded-full border border-white/10"
        />
        <div className="relative">
          <p className="inline-flex items-center gap-2 rounded-pill bg-white/15 px-3 py-1.5 text-caption font-semibold tracking-wide text-white backdrop-blur">
            <Sparkles size={14} aria-hidden="true" />
            JFT-Basics Practice Library
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <h1 className="text-display font-bold tracking-tight">
                Mock tests
              </h1>
              <p className="mt-2 max-w-xl text-small leading-relaxed text-white/80 sm:text-body">
                Build confidence with full-length practice across all four
                JFT-Basic skills. Pick up where you left off or start a fresh
                set.
              </p>
            </div>
            <p className="text-caption font-medium text-white/75">
              {testManifest.tests.length} original practice sets
            </p>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              {
                icon: BookOpenCheck,
                value: "48",
                label: "questions per test",
              },
              { icon: Clock3, value: "60", label: "minutes per test" },
              { icon: Layers3, value: "12 × 4", label: "skill sections" },
            ].map(({ icon: Icon, value, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-control border border-white/15 bg-white/10 px-4 py-3 backdrop-blur"
              >
                <Icon size={18} aria-hidden="true" />
                <span>
                  <span className="block text-small font-bold tabular-nums">
                    {value}
                  </span>
                  <span className="block text-caption text-white/75">
                    {label}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="mt-7" aria-labelledby="test-list-heading">
        <div className="mb-4">
          <div>
            <h2
              id="test-list-heading"
              className="text-xl font-semibold tracking-tight"
            >
              Choose your practice set
            </h2>
            <p className="mt-1 text-sm text-muted-fg">
              Each set includes 12 questions in every skill.
            </p>
          </div>
        </div>

        <TestFilters
          filter={filter}
          onFilterChange={setFilter}
          totalCount={tests.length}
        />

        {tests.length === 0 ? (
          <EmptyState
            title="No tests in this filter"
            description="Choose a different status filter to see more practice sets."
          />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {tests.map((test) => (
              <MockTestCard key={test.id} test={test} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
