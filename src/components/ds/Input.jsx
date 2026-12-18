import { X } from "lucide-react";

export default function Input({
  label,
  hint,
  error,
  icon: Icon,
  value,
  onChange,
  onClear,
  id,
  className = "",
  ...rest
}) {
  const showClear = Boolean(onClear && value);

  return (
    <div className={`ds-field ${className}`.trim()}>
      {label && (
        <label className="ds-field-label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="ds-input-wrap">
        {Icon && (
          <span className="ds-input-icon" aria-hidden="true">
            <Icon size={15} />
          </span>
        )}
        <input
          id={id}
          className={`ds-input ${Icon ? "has-icon" : ""} ${showClear ? "has-clear" : ""} ${error ? "is-error" : ""}`}
          value={value}
          onChange={onChange}
          {...rest}
        />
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
