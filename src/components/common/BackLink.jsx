import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

/** Small "go back" text link used at the top of detail pages. */
export default function BackLink({ to, children, className = "" }) {
  return (
    <Link
      to={to}
      className={`inline-flex h-10 items-center gap-1 text-small font-medium text-muted-fg hover:text-fg ${className}`}
    >
      <ArrowLeft size={16} aria-hidden="true" /> {children}
    </Link>
  );
}
