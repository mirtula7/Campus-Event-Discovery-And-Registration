import { useState } from "react";
import "./Auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("If this email is registered, a password reset link will be sent.");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Forgot Password?</h1>

        <p className="auth-description">
          Enter your registered email address and we'll help you reset your
          password.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">Send Reset Link</button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        <a href="/" className="back-link">
          Back to Login
        </a>
      </div>
    </div>
  );
}

export default ForgotPassword;