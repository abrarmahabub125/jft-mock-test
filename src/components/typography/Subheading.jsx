import clsx from "clsx";

export default function Subheading({ as: Component = "p", className, children, ...props }) {
  return (
    <Component
      className={clsx("text-small font-medium", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
