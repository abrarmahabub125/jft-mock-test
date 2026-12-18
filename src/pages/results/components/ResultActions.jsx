import { Link } from "react-router-dom";
import { ClipboardList, RotateCcw, Printer } from "lucide-react";

const base =
  "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-control px-4 text-small font-semibold transition-colors duration-150";

/** Action row under the marksheet (hidden when printing). */
export default function ResultActions({ attemptId, examId }) {
  return (
    <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row">
      <Link
        to={`/results/${attemptId}/review`}
        className={`${base} bg-primary text-primary-fg py-2.5 hover:opacity-90`}
      >
        <ClipboardList size={16} aria-hidden="true" /> Review answers
      </Link>
      <Link
        to={`/mock-tests/${examId}`}
        className={`${base} border border-border py-2.5 bg-card hover:bg-muted`}
      >
        <RotateCcw size={16} aria-hidden="true" /> Retry test
      </Link>
      <button
        type="button"
        onClick={() => window.print()}
        className={`${base} border border-border py-2.5 bg-card hover:bg-muted`}
      >
        <Printer size={16} aria-hidden="true" /> Print
      </button>
    </div>
  );
}
