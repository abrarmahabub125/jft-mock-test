import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import EmptyState from "../ui/EmptyState";

export default function NotFoundPage() {
  return (
    <div className="container-page py-16">
      <EmptyState
        icon={<Compass size={40} aria-hidden="true" />}
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
        action={
          <Link
            to="/"
            className="mt-2 inline-flex h-11 items-center rounded-control bg-primary px-5 text-small font-semibold text-primary-fg"
          >
            Back to home
          </Link>
        }
      />
    </div>
  );
}
