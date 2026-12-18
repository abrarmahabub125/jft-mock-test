import { useCallback, useEffect, useRef } from "react";
import { LockKeyhole } from "lucide-react";

/**
 * Section transition confirmation. Lists the section's unanswered question
 * numbers (if any) and requires explicit confirmation; confirming locks the
 * section permanently for the attempt.
 */
export default function SectionCompletionDialog({
  open,
  sectionTitle,
  nextSectionTitle,
  unanswered,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onCancel();
      if (e.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll("button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [onCancel],
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onKeyDown]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="section-complete-title"
        aria-describedby="section-complete-desc"
        className="w-full max-w-md rounded-dialog border border-border bg-card p-6 shadow-lg"
      >
        <h2
          id="section-complete-title"
          className="flex items-center gap-2 text-section-title font-semibold"
        >
          <LockKeyhole size={20} aria-hidden="true" className="text-primary" />
          Finish {sectionTitle}?
        </h2>
        <p id="section-complete-desc" className="mt-2 text-small text-muted-fg">
          {unanswered.length > 0
            ? `You have not answered question${unanswered.length > 1 ? "s" : ""} ${unanswered.join(", ")}. These will be scored as incorrect.`
            : "All 12 questions have been answered."}
        </p>
        <p className="mt-2 text-small text-muted-fg">
          Once you continue, this section is <strong>permanently locked</strong>{" "}
          — you cannot return to change answers. The exam moves on to{" "}
          <strong>{nextSectionTitle}</strong> starting at Question 1.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-3 md:flex-row md:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="h-11 rounded-control border border-border px-5 text-small font-semibold hover:bg-muted"
          >
            {unanswered.length > 0 ? "Back to unanswered questions" : "Not yet"}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-11 rounded-control bg-primary px-5 text-small font-semibold text-primary-fg hover:opacity-90"
          >
            Lock section &amp; continue
          </button>
        </div>
      </div>
    </div>
  );
}
