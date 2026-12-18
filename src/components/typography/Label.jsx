import clsx from "clsx";

export default function Label({
  as: Component = "p",
  tone = "muted",
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={clsx(
        "text-caption font-semibold",
        tone === "muted" && "text-muted-fg",
        tone === "primary" && "text-primary",
        tone === "white" && "text-white",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
