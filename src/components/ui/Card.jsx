import clsx from "clsx";

export default function Card({
  as: Component = "div",
  interactive = false,
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={clsx(
        "rounded-card border border-border bg-card",
        interactive &&
          "shadow-sm transition-all duration-200 hover:border-primary/40 hover:shadow-lg",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
