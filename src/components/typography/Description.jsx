import clsx from "clsx";

export default function Description({
  as: Component = "p",
  size = "small",
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={clsx(
        size === "small" && "text-small",
        size === "caption" && "text-caption",
        "text-muted-fg",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
