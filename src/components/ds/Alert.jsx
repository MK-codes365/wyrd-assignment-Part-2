import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

const ALERT_ICONS = {
  info: Info,
  warning: AlertTriangle,
  danger: AlertCircle,
  success: CheckCircle2,
};

export default function Alert({ variant = "info", title, children, action, className = "" }) {
  const Icon = ALERT_ICONS[variant] || Info;

  return (
    <div className={`ds-alert ds-alert-${variant} ${className}`.trim()} role="status">
      <div className="ds-alert-main">
        <Icon size={17} className="ds-alert-icon" aria-hidden="true" />
        <div>
          {title && <div className="ds-alert-title">{title}</div>}
          <div className="ds-alert-body">{children}</div>
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
