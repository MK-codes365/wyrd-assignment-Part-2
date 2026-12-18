export default function Button({
  children,
  variant = "secondary",
  size = "md",
  className = "",
  type = "button",
  ...rest
}) {
  return (
    <button
      type={type}
      className={`ds-btn ds-btn-${variant} ds-btn-${size} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
