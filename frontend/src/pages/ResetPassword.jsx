import { useState } from "react";
import { Link } from "react-router-dom";
import "./ResetPassword.css";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const requirements = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const completedRequirements =
    Object.values(requirements).filter(Boolean).length;

  const passwordsMatch =
    confirmPassword.length > 0 && password === confirmPassword;

  let strength = {
    text: "",
    level: 0,
  };

  if (password.length > 0) {
    if (completedRequirements <= 1) {
      strength = { text: "Weak", level: 1 };
    } else if (completedRequirements <= 3) {
      strength = { text: "Medium", level: 2 };
    } else {
      strength = { text: "Strong", level: 3 };
    }
  }

  const canSubmit =
    completedRequirements === 4 && passwordsMatch;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (canSubmit) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <main className="reset-page">
        <div className="background-glow glow-one"></div>
        <div className="background-glow glow-two"></div>

        <section className="reset-card success-card">
          <div className="brand">
            <div className="brand-icon">✦</div>
            <span>Campus Events</span>
          </div>

          <div className="success-icon">✓</div>

          <h1>Password reset successful!</h1>

          <p className="success-text">
            Your password has been updated successfully.
            You can now sign in securely with your new password.
          </p>

          <Link to="/" className="primary-button">
            Continue to Sign In
            <span>→</span>
          </Link>
        </section>

        <p className="page-footer">
          © 2026 Campus Events · Secure Account Recovery
        </p>
      </main>
    );
  }

  return (
    <main className="reset-page">
      <div className="background-glow glow-one"></div>
      <div className="background-glow glow-two"></div>

      <section className="reset-card">

        {/* Brand */}
        <div className="brand">
          <div className="brand-icon">✦</div>
          <span>Campus Events</span>
        </div>

        {/* Icon */}
        <div className="lock-icon">
          🔐
        </div>

        <h1>Reset your password</h1>

        <p className="subtitle">
          Create a new password to securely access your
          Campus Events account.
        </p>

        <form onSubmit={handleSubmit}>

          {/* New Password */}
          <div className="form-group">
            <label htmlFor="password">
              New Password
            </label>

            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your new password"
              />

              <button
                type="button"
                className="eye-button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "◉" : "◌"}
              </button>
            </div>
          </div>

          {/* Password Strength */}
          {password.length > 0 && (
            <div className="strength-section">
              <div className="strength-header">
                <span>Password strength</span>

                <span
                  className={`strength-text strength-${strength.level}`}
                >
                  {strength.text}
                </span>
              </div>

              <div className="strength-bars">
                <span
                  className={
                    strength.level >= 1 ? "active" : ""
                  }
                ></span>

                <span
                  className={
                    strength.level >= 2 ? "active" : ""
                  }
                ></span>

                <span
                  className={
                    strength.level >= 3 ? "active" : ""
                  }
                ></span>
              </div>
            </div>
          )}

          {/* Requirements */}
          <div className="requirements">
            <p>Password must contain:</p>

            <div className={requirements.length ? "valid" : ""}>
              <span>
                {requirements.length ? "✓" : "○"}
              </span>
              At least 8 characters
            </div>

            <div className={requirements.uppercase ? "valid" : ""}>
              <span>
                {requirements.uppercase ? "✓" : "○"}
              </span>
              One uppercase letter
            </div>

            <div className={requirements.number ? "valid" : ""}>
              <span>
                {requirements.number ? "✓" : "○"}
              </span>
              One number
            </div>

            <div className={requirements.special ? "valid" : ""}>
              <span>
                {requirements.special ? "✓" : "○"}
              </span>
              One special character
            </div>
          </div>

          {/* Confirm Password */}
          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <div className="password-wrapper">
              <input
                id="confirmPassword"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Re-enter your new password"
                className={
                  confirmPassword.length > 0 &&
                  !passwordsMatch
                    ? "input-error"
                    : ""
                }
              />

              <button
                type="button"
                className="eye-button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword ? "◉" : "◌"}
              </button>
            </div>

            {confirmPassword.length > 0 &&
              !passwordsMatch && (
                <span className="error-message">
                  Passwords do not match.
                </span>
              )}

            {passwordsMatch && (
              <span className="match-message">
                ✓ Passwords match
              </span>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="primary-button"
            disabled={!canSubmit}
          >
            Reset Password
            <span>→</span>
          </button>
        </form>

        {/* Back */}
        <Link to="/" className="back-link">
          <span>←</span>
          Back to Sign In
        </Link>

        {/* Security */}
        <div className="security-note">
          <span>🛡️</span>
          Your password is securely protected.
        </div>
      </section>

      <p className="page-footer">
        © 2026 Campus Events · Secure Account Recovery
      </p>
    </main>
  );
}

export default ResetPassword;