import { useState } from "react";
import {
  LockIcon,
  EyeIcon,
  EyeOffIcon,
} from "./icons";

export default function PasswordField({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={`field ${error ? "field-error" : ""}`}>

      <label
        htmlFor={name}
        className="field-label"
      >
        {label}
      </label>

      <div className="field-control">

        <span className="field-icon">
          <LockIcon />
        </span>

        <input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete="new-password"
          placeholder={placeholder}
          className="field-input password-input"
          aria-invalid={!!error}
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() =>
            setVisible((previous) => !previous)
          }
          aria-label={
            visible
              ? "Hide password"
              : "Show password"
          }
        >
          {visible ? (
            <EyeOffIcon />
          ) : (
            <EyeIcon />
          )}
        </button>

      </div>

      {error && (
        <p className="field-error-message">
          {error}
        </p>
      )}

    </div>
  );
}