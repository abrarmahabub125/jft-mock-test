import { Link } from "react-router-dom";
import { ArrowUpRight, Check, RotateCcw } from "lucide-react";
import Card from "../../../components/ui/Card";
import Heading from "../../../components/typography/Heading";
import Description from "../../../components/typography/Description";
import Button from "../../../components/ui/Button";

const STATUS = {
  completed: {
    label: "Completed",
    className: "bg-skill-reading/15 text-skill-reading",
    action: "View results",
  },
  "in-progress": {
    label: "In progress",
    className: "bg-warning/20 text-warning-fg",
    action: "Resume test",
  },
  "not-started": {
    label: "Not started",
    className: "bg-muted text-muted-fg",
    action: "Start test",
  },
};

export default function MockTestCard({ test }) {
  const status = STATUS[test.status] ?? STATUS["not-started"];
  const testNumber = test.id.match(/\d+$/)?.[0] ?? "01";
  const to =
    test.status === "completed" && test.attemptId
      ? `/results/${test.attemptId}`
      : `/mock-tests/${test.id}`;

  return (
    <li className="min-w-0">
      <Link
        to={to}
        className="group block h-full"
      >
        <Card interactive className="flex h-full flex-col p-4 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Heading as="h2" level="card" className="tracking-tight">
                {test.title}
              </Heading>
              <Description size="caption" className="mt-0.5">
              {test.questionCount} questions
              </Description>
            </div>
            <span className="inline-flex rounded-pill bg-primary/10 px-3 py-1.5 text-caption font-bold uppercase tracking-wide text-primary">
              Set {testNumber}
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
            <span
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-pill px-3 py-1.5 text-xs font-medium ${status.className}`}
            >
              {test.status === "completed" && (
                <Check size={13} aria-hidden="true" />
              )}
              {status.label}
            </span>

            <Button
              as="span"
              size="sm"
              className="rounded-lg group-hover:bg-primary/90"
            >
            {test.status === "in-progress" ? (
              <RotateCcw size={15} aria-hidden="true" />
            ) : (
              <ArrowUpRight size={16} aria-hidden="true" />
            )}
            {status.action}
            </Button>
          </div>
        </Card>
      </Link>
    </li>
  );
}
