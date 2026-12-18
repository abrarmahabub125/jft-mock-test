import clsx from "clsx";

const styles = {
  display: "text-display",
  page: "text-page-title",
  section: "text-section-title",
  card: "text-card-title",
};

export default function Heading({
  as: Component = "h2",
  level = "section",
  className,
  children,
  ...props
}) {
  return (
    <Component
      className={clsx("font-semibold", styles[level], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
