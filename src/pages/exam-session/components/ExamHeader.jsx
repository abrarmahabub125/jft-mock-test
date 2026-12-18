import { ListChecks } from "lucide-react";
import { ExamTimer } from "./ExamTimer";

/**
 * Gradient sticky exam header: brand gradient bar with the exam title,
 * total-question badge and the timer on the right.
 */
export default function ExamHeader({ exam, remaining }) {
  return (
    <header className="sticky top-0 z-30 shadow-md">
      <div className="border-b border-border bg-card/95 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-full max-w-[55rem] items-center justify-between gap-3 px-4 md:px-6">
          <span aria-hidden="true" className="inline-flex min-w-0 items-center gap-2 text-fg">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-control bg-primary/10 text-primary">
              <ListChecks size={17} />
            </span>
            <span className="min-w-0 truncate text-sm font-bold md:text-base">
              {exam.title}
            </span>
          </span>

          <ExamTimer seconds={remaining} />
        </div>
      </div>
    </header>
  );
}
