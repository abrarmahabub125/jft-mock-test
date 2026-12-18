import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "./navItems";

export default function MainNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden h-full min-w-0 items-center gap-0.5 md:ml-auto md:flex md:self-center lg:mx-auto lg:ml-10"
    >
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `group relative inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-pill px-3.5 text-small font-semibold transition-colors duration-150 ${
              isActive
                ? "bg-accent text-accent-fg"
                : "text-muted-fg hover:bg-muted hover:text-fg"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                size={16}
                strokeWidth={isActive ? 2.4 : 2}
                aria-hidden="true"
              />
              {label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
