import { useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import EmptyState from "../../components/ui/EmptyState";
import PageLoading from "../../components/ui/PageLoading";
import BackLink from "../../components/common/BackLink";
import { useScoredAttempt } from "../../hooks/useScoredAttempts";
import ReviewItem from "./components/ReviewItem";
import QuestionPager from "./components/QuestionPager";

export default function ReviewPage() {
  const { attemptId } = useParams();
  const { data, missing } = useScoredAttempt(attemptId);
  const [index, setIndex] = useState(0);

  if (missing) {
    return (
      <div className="py-10">
        <EmptyState
          title="Review not available"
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

  if (!data) return <PageLoading label="Loading review…" />;

  const { exam, result } = data;
  const total = exam.questions.length;

  return (
    <div className="mx-auto w-full max-w-5xl">
      <BackLink to={`/results/${attemptId}`}>Back to marksheet</BackLink>

      <h1 className="mt-3 text-page-title font-semibold">
        Answer review — {exam.title}
      </h1>
      <p className="mt-1 text-small text-muted-fg">
        Question {index + 1} of {total}
      </p>

      <QuestionPager
        total={total}
        index={index}
        statuses={result.questionResults.map((r) => r.status)}
        onSelect={setIndex}
      />

      <ul className="mt-6">
        <ReviewItem exam={exam} result={result} index={index} />
      </ul>

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-control border border-border px-4 text-small font-semibold disabled:opacity-40"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Previous
        </button>
        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(total - 1, i + 1))}
          disabled={index === total - 1}
          className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-control bg-primary px-4 text-small font-semibold text-primary-fg disabled:opacity-40"
        >
          Next <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
