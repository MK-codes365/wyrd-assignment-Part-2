import StatusTag from "./StatusTag";

export default function TableRow({
  title,
  meta,
  appLabel,
  status,
  statusLabel,
  ballInCourt,
  rightValue,
  rightMeta,
  isOverdue = false,
  onClick,
}) {
  const Tag = onClick ? "button" : "div";

  return (
    <Tag
      type={onClick ? "button" : undefined}
      className={`ds-row ${onClick ? "is-clickable" : ""}`}
      onClick={onClick}
    >
      <div className="ds-row-main">
        <div className="ds-row-title">{title}</div>
        {meta && <div className="ds-row-meta">{meta}</div>}
      </div>

      {appLabel ? <span className="ds-row-app">{appLabel}</span> : <span />}

      <div className="ds-row-tags">
        {ballInCourt && <StatusTag status={ballInCourt} />}
        {status && status !== ballInCourt && <StatusTag status={status} label={statusLabel} />}
      </div>

      <div className="ds-row-right">
        {rightValue && <span className="ds-row-value">{rightValue}</span>}
        {rightMeta && (
          <span className={`ds-row-date ${isOverdue ? "is-overdue" : ""}`}>{rightMeta}</span>
        )}
      </div>
    </Tag>
  );
}
