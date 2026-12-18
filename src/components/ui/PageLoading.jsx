/** Consistent inline loading placeholder for pages. */
export default function PageLoading({ label = "Loading…" }) {
  return <p className="py-10 text-small text-muted-fg">{label}</p>;
}
