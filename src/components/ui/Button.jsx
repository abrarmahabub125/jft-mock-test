import clsx from "clsx";

const variants = {
  primary: "bg-primary text-primary-fg hover:opacity-90",
  secondary: "border border-border bg-card text-fg hover:bg-muted",
  white: "bg-white text-on-brand shadow-md",
  ghost: "text-muted-fg hover:bg-muted hover:text-fg",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors duration-150",
        size === "sm" && "h-9 px-4 text-caption",
        size === "md" && "h-10 px-5 text-small",
        size === "lg" && "h-11 px-5 text-small",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
