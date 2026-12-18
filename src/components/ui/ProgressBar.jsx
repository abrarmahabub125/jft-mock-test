import clsx from "clsx";

export default function ProgressBar({
  value = 0,
  barClassName = "bg-primary",
  className,
  label,
}) {
  const normalizedValue = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div
      className={clsx("h-2 overflow-hidden rounded-pill bg-muted", className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={normalizedValue}
    >
      <div
        className={clsx("h-full rounded-pill transition-[width] duration-300", barClassName)}
        style={{ width: `${normalizedValue}%` }}
      />
    </div>
  );
}
