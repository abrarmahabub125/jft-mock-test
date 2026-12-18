import clsx from "clsx";

export default function PageLayout({ className, children, ...props }) {
  return (
    <div className={clsx("container-page", className)} {...props}>
      {children}
    </div>
  );
}
