export default function Card({
  title,
  subtitle,
  action,
  footer,
  variant = "default",
  flush = false,
  className = "",
  children,
}) {
  const variantClass = variant === "default" ? "" : `ds-card-${variant}`;
  const hasHead = title || subtitle || action;

  return (
    <section className={`ds-card ${variantClass} ${className}`.trim()}>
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
    </section>
  );
}
