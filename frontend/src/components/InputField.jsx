export default function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  icon,
  autoComplete,
  placeholder,
  as = "input",
  children,
}) {
  const Tag = as;

  return (
    <div className={`field ${error ? "field-error" : ""}`}>

      <label
        htmlFor={name}
        className="field-label"
      >
        {label}
      </label>

      <div className="field-control">

        {icon && (
          <span
            className="field-icon"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}

        <Tag
          id={name}
          name={name}
          type={as === "input" ? type : undefined}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="field-input"
          aria-invalid={!!error}
        >
          {children}
        </Tag>

      </div>

      {error && (
        <p className="field-error-message">
          {error}
        </p>
      )}

    </div>
  );
}