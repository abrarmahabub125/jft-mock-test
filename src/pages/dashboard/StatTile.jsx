function StatTile({ label, value, tone, suffix }) {
  return (
    <div className="min-w-0 rounded-card border border-border bg-card p-4">
      <p
        className={`flex items-center gap-1 text-page-title font-bold leading-tight tabular-nums ${tone}`}
      >
        {value}
        {suffix && <span aria-hidden="true">{suffix}</span>}
      </p>
      <p className="text-caption mt-1 font-medium text-muted-fg">{label}</p>
    </div>
  );
}
export default StatTile;
