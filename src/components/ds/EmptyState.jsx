import { Inbox } from "lucide-react";

export default function EmptyState({ icon: Icon = Inbox, title, description, action }) {
  return (
    <div className="ds-empty">
      <span className="ds-empty-icon" aria-hidden="true">
        <Icon size={22} />
      </span>
      <h3 className="ds-empty-title">{title}</h3>
      {description && <p className="ds-empty-desc">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
