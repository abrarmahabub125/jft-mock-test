import Heading from "../typography/Heading";
import Label from "../typography/Label";
import Description from "../typography/Description";

export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="mb-6">
      {eyebrow && (
        <Label tone="primary" className="uppercase tracking-wide">
          {eyebrow}
        </Label>
      )}
      <div className="mt-1 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <Heading as="h1" level="page">{title}</Heading>
          {description && (
            <Description className="mt-1">{description}</Description>
          )}
        </div>
        {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
      </div>
    </header>
  );
}
