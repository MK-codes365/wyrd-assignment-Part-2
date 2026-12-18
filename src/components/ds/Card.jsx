export default function Card({
  title,
  subtitle,
  action,
  footer,
  variant = "default",
  flush = false,
  isActive = false,
  onClick,
  className = "",
  children,
}) {
  const variantClass = variant === "default" ? "" : `ds-card-${variant}`;
  const hasHead = title || subtitle || action;
  const inner = (
    <>
      {hasHead && (
        <header className="ds-card-head">
          <div>
            {title && <h3 className="ds-card-title">{title}</h3>}
            {subtitle && <p className="ds-card-subtitle">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </header>
      )}
      <div className={`ds-card-body ${flush ? "is-flush" : ""}`}>{children}</div>
      {footer && <footer className="ds-card-foot">{footer}</footer>}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={isActive}
        className={`ds-card ${variantClass} ds-card-interactive ${isActive ? "is-active" : ""} ${className}`.trim()}
      >
        {inner}
      </button>
    );
  }

  return (
    <section className={`ds-card ${variantClass} ${className}`.trim()}>
      {inner}
    </section>
  );
}
