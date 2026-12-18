import { NavLink } from "react-router-dom";
import { NAV_ITEMS } from "./navItems";

export default function MobileNavigation() {
  return (
    <nav
      aria-label="Bottom navigation"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pt-1.5 shadow-[0_-6px_20px_var(--shadow-md)] md:hidden"
    >
      <div className="mx-auto flex max-w-auto items-stretch justify-between px-2">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-1.5 rounded-control text-[0.665rem] font-semibold leading-none transition-colors duration-150 ${
                isActive ? "text-primary" : "text-muted-fg hover:text-fg"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`grid h-7 w-10 place-items-center rounded-pill transition-colors duration-150 ${
                    isActive ? "bg-accent" : ""
                  }`}
                >
                  <Icon
                    size={18}
                    strokeWidth={isActive ? 2.5 : 2}
                    aria-hidden="true"
                  />
                </span>
                <span className="block leading-none">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
