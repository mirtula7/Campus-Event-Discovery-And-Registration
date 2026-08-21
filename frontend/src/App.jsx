import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ResetPassword from "./pages/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword";
import "./App.css";

function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-glow login-glow-one"></div>
      <div className="login-glow login-glow-two"></div>

      <section className="login-card">

        {/* Logo */}
        <div className="login-brand">
          <div className="login-brand-icon">✦</div>
          <span>Campus Events</span>
        </div>

        {/* Welcome */}
        <div className="welcome-icon">🎓</div>

        <h1>Welcome back!</h1>

        <p className="login-subtitle">
          Sign in to discover and register for exciting
          campus events.
        </p>

        {/* Login Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Login functionality will be connected to the backend.");
          }}
        >
          <div className="login-form-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              type="email"
              placeholder="Enter your college email"
              required
            />
          </div>

          <div className="login-form-group">
            <div className="password-label-row">
              <label htmlFor="loginPassword">
                Password
              </label>

              <Link to="/forgot-password">
                Forgot password?
              </Link>
            </div>

            <input
              id="loginPassword"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button className="login-button" type="submit">
            Sign In
            <span>→</span>
          </button>
        </form>

        {/* Divider */}
        <div className="login-divider">
          <span>or</span>
        </div>

        {/* Register */}
        <p className="register-text">
          Don't have an account?
          <button
            type="button"
            onClick={() =>
              alert("Registration page will be added next.")
            }
          >
            Create an account
          </button>
        </p>

        {/* Security */}
        <div className="login-security">
          🛡️ Secure campus event platform
        </div>
      </section>

      <p className="login-footer">
        © 2026 Campus Events · Built for campus communities
      </p>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;