import { X } from "lucide-react";

export default function Input({
  as = "input",
  label,
  hint,
  error,
  icon: Icon,
  value,
  onChange,
  onClear,
  id,
  className = "",
  children,
  ...rest
}) {
  const showClear = as === "input" && Boolean(onClear && value);
  const inputClass = `ds-input ${Icon ? "has-icon" : ""} ${showClear ? "has-clear" : ""} ${error ? "is-error" : ""}`.trim();

  let control;
  if (as === "textarea") {
    control = (
      <textarea
        id={id}
        className={inputClass}
        value={value}
        onChange={onChange}
        {...rest}
      />
    );
  } else if (as === "select") {
    control = (
      <select
        id={id}
        className={inputClass}
        value={value}
        onChange={onChange}
        {...rest}
      >
        {children}
      </select>
    );
  } else {
    control = (
      <input
        id={id}
        className={inputClass}
        value={value}
        onChange={onChange}
        {...rest}
      />
    );
  }

  return (
    <div className={`ds-field ${className}`.trim()}>
      {label && (
        <label className="ds-field-label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="ds-input-wrap">
        {Icon && as === "input" && (
          <span className="ds-input-icon" aria-hidden="true">
            <Icon size={15} />
          </span>
        )}
        {control}
        {showClear && (
          <button
            type="button"
            className="ds-input-clear"
            aria-label="Clear input"
            onClick={onClear}
          >
            <X size={13} />
          </button>
        )}
      </div>
      {(error || hint) && (
        <span className={`ds-field-hint ${error ? "is-error" : ""}`}>{error || hint}</span>
      )}
    </div>
  );
}
