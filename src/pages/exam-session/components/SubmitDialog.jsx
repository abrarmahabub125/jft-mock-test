import { useCallback, useEffect, useRef } from "react";

export default function SubmitDialog({
  open,
  unansweredCount,
  total,
  onCancel,
  onConfirm,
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
        aria-labelledby="submit-title"
        aria-describedby="submit-desc"
        className="w-full max-w-md rounded-dialog border border-border bg-card p-6 shadow-lg"
      >
        <h2 id="submit-title" className="text-section-title font-semibold">
          Submit exam?
        </h2>
        <p id="submit-desc" className="mt-2 text-small text-muted-fg">
          {unansweredCount > 0
            ? `You have ${unansweredCount} of ${total} questions unanswered. Unanswered questions are scored as incorrect.`
            : "All questions have been answered. You cannot change answers after submitting."}
        </p>
        <div className="mt-6 flex flex-col-reverse gap-3 md:flex-row md:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="h-11 rounded-control border border-border px-5 text-small font-semibold hover:bg-muted"
          >
            Keep working
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-11 rounded-control bg-primary px-5 text-small font-semibold text-primary-fg hover:opacity-90"
          >
            Submit exam
          </button>
        </div>
      </div>
    </div>
  );
}
