import { Check, ChevronRight } from "lucide-react";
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
  checked = false,
  onToggleCheck,
  onClick,
}) {
  // Avoid nested <button> when a check toggle and row click are both present.
  const useDiv = Boolean(onToggleCheck) || !onClick;

  function handleKeyDown(e) {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick();
    }
  }

  const content = (
    <>
      <div className="ds-row-lead">
        {onToggleCheck && (
          <button
            type="button"
            className={`ds-row-check ${checked ? "is-checked" : ""}`}
            aria-label={checked ? `Mark "${title}" active again` : `Mark "${title}" done`}
            aria-pressed={checked}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCheck();
            }}
          >
            <Check size={12} strokeWidth={3} />
          </button>
        )}
        <div className="ds-row-main">
          <div className="ds-row-title">{title}</div>
          {meta && <div className="ds-row-meta">{meta}</div>}
        </div>
      </div>

      {appLabel ? <span className="ds-row-app">{appLabel}</span> : <span />}

      <div className="ds-row-tags">
        {ballInCourt && <StatusTag status={ballInCourt} />}
        {status && status !== ballInCourt && <StatusTag status={status} label={statusLabel} />}
      </div>

      <div className="ds-row-right-wrap">
        <div className="ds-row-right">
          {rightValue && <span className="ds-row-value">{rightValue}</span>}
          {rightMeta && (
            <span className={`ds-row-date ${isOverdue ? "is-overdue" : ""}`}>{rightMeta}</span>
          )}
        </div>
        {onClick && <ChevronRight size={15} className="ds-row-chevron" aria-hidden="true" />}
      </div>
    </>
  );

  if (!useDiv) {
    return (
      <button
        type="button"
        className={`ds-row is-clickable ${checked ? "is-done" : ""}`}
        onClick={onClick}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`ds-row ${onClick ? "is-clickable" : ""} ${checked ? "is-done" : ""}`}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
    >
      {content}
    </div>
  );
}
