import Card from "./Card";
import Heading from "../typography/Heading";
import Description from "../typography/Description";

export default function EmptyState({ icon, title, description, action }) {
  return (
    <Card className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      {icon && <div className="text-muted-fg">{icon}</div>}
      <Heading level="card">{title}</Heading>
      {description && (
        <Description className="max-w-sm">{description}</Description>
      )}
      {action}
    </Card>
  );
}
