import { useState } from "react";
import InputField from "../components/InputField";
import PasswordField from "../components/PasswordField";
import EventNetwork from "../components/EventNetwork";

import {
  UserIcon,
  IdIcon,
  MailIcon,
  DepartmentIcon,
  CheckCircleIcon,
  AlertIcon,
} from "../components/icons";

import {
  registerStudent,
  getRegistrationErrorMessage,
} from "../services/authService";

const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Business Administration",
  "Other",
];

const EMPTY_FORM = {
  name: "",
  studentId: "",
  email: "",
  department: "",
  password: "",
  confirmPassword: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STUDENT_ID_PATTERN = /^[A-Za-z0-9-]{3,20}$/;
const PASSWORD_PATTERN = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

function validateField(name, value, form) {
  switch (name) {
    case "name":
      return value.trim().length >= 2
        ? ""
        : "Please enter your full name.";

    case "studentId":
      return STUDENT_ID_PATTERN.test(value.trim())
        ? ""
        : "Student ID must contain 3–20 letters, numbers or dashes.";

    case "email":
      return EMAIL_PATTERN.test(value.trim())
        ? ""
        : "Please enter a valid email address.";

    case "department":
      return value ? "" : "Please select your department.";

    case "password":
      return PASSWORD_PATTERN.test(value)
        ? ""
        : "Use at least 8 characters with a letter and number.";

    case "confirmPassword":
      return value === form.password
        ? ""
        : "Passwords do not match.";

    default:
      return "";
  }
}

export default function StudentRegistration() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (submitError) {
      setSubmitError("");
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value, form),
    }));
  }

  function validateAll() {
    const nextErrors = {};

    Object.keys(EMPTY_FORM).forEach((name) => {
      nextErrors[name] = validateField(
        name,
        form[name],
        form
      );
    });

    setErrors(nextErrors);

    const allTouched = {};

    Object.keys(EMPTY_FORM).forEach((name) => {
      allTouched[name] = true;
    });

    setTouched(allTouched);

    return Object.values(nextErrors).every(
      (message) => !message
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSubmitError("");

    if (!validateAll()) {
      return;
    }

    setStatus("submitting");

    try {
      await registerStudent(form);

      setStatus("success");

      setForm(EMPTY_FORM);
      setErrors({});
      setTouched({});
    } catch (error) {
      setStatus("idle");

      setSubmitError(
        getRegistrationErrorMessage(error)
      );
    }
  }

  if (status === "success") {
    return (
      <div className="auth-page">
        <section className="success-screen">
          <div className="success-card">
            <CheckCircleIcon />

            <div className="success-badge">
              Registration Successful
            </div>

            <h1>Welcome to Campus Events!</h1>

            <p>
              Your student account has been created
              successfully. You can now discover and register
              for campus events.
            </p>

            <button
              className="submit-btn"
              onClick={() => setStatus("idle")}
            >
              Register another student
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <main className="auth-page">

      {/* LEFT SIDE */}
      <section className="hero">

        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="hero-content">

          <div className="brand">
            <div className="brand-icon">CE</div>

            <div>
              <strong>Campus Events</strong>
              <span>Discovery & Registration</span>
            </div>
          </div>

          <div className="hero-text">

            <div className="eyebrow">
              CAMPUS EVENT PLATFORM
            </div>

            <h1>
              Discover what's
              <span> happening.</span>
            </h1>

            <p>
              Find workshops, technical events, cultural
              fests, hackathons and meetups happening
              across your campus.
            </p>

          </div>

          <div className="hero-features">

            <div className="feature">
              <div className="feature-icon">✦</div>

              <div>
                <strong>Discover events</strong>
                <span>Explore everything happening on campus.</span>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">✓</div>

              <div>
                <strong>Register instantly</strong>
                <span>Secure your place in just a few clicks.</span>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">◷</div>

              <div>
                <strong>Track participation</strong>
                <span>Keep all your registrations in one place.</span>
              </div>
            </div>

          </div>

        </div>

        <EventNetwork />

        <div className="hero-footer">
          <span>Built for students</span>
          <span>•</span>
          <span>Made for campus life</span>
        </div>

      </section>

      {/* RIGHT SIDE */}
      <section className="form-section">

        <div className="form-container">

          <div className="mobile-brand">
            <div className="brand-icon">CE</div>
            <strong>Campus Events</strong>
          </div>

          <div className="form-header">

            <div className="form-step">
              <span>01</span>
              <div></div>
              <small>ACCOUNT SETUP</small>
            </div>

            <h2>Create your account</h2>

            <p>
              Join your campus community and never miss
              an event again.
            </p>

          </div>

          {submitError && (
            <div className="banner banner-error">
              <AlertIcon />
              <span>{submitError}</span>
            </div>
          )}

          <form
            className="registration-form"
            onSubmit={handleSubmit}
            noValidate
          >

            <div className="form-grid">

              <InputField
                label="Full name"
                name="name"
                value={form.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name ? errors.name : ""}
                icon={<UserIcon />}
                autoComplete="name"
                placeholder="Aditi Sharma"
              />

              <InputField
                label="Student ID"
                name="studentId"
                value={form.studentId}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  touched.studentId
                    ? errors.studentId
                    : ""
                }
                icon={<IdIcon />}
                autoComplete="off"
                placeholder="STU001"
              />

            </div>

            <InputField
              label="College email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={
                touched.email
                  ? errors.email
                  : ""
              }
              icon={<MailIcon />}
              autoComplete="email"
              placeholder="you@college.edu"
            />

            <InputField
              label="Department"
              name="department"
              as="select"
              value={form.department}
              onChange={handleChange}
              onBlur={handleBlur}
              error={
                touched.department
                  ? errors.department
                  : ""
              }
              icon={<DepartmentIcon />}
            >
              <option value="" disabled>
                Select your department
              </option>

              {DEPARTMENTS.map((department) => (
                <option
                  key={department}
                  value={department}
                >
                  {department}
                </option>
              ))}
            </InputField>

            <div className="form-divider">
              <span>SECURITY</span>
            </div>

            <div className="form-grid">

              <PasswordField
                label="Password"
                name="password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  touched.password
                    ? errors.password
                    : ""
                }
                placeholder="8+ characters"
              />

              <PasswordField
                label="Confirm password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                error={
                  touched.confirmPassword
                    ? errors.confirmPassword
                    : ""
                }
                placeholder="Re-enter password"
              />

            </div>

            <div className="password-hint">
              <span>✓</span>
              At least 8 characters, including a letter
              and a number.
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? (
                <>
                  <span className="spinner"></span>
                  Creating account...
                </>
              ) : (
                <>
                  Create student account
                  <span className="arrow">→</span>
                </>
              )}
            </button>

            <p className="login-text">
              Already have an account?
              <button
                type="button"
                className="link-btn"
                disabled
              >
                Log in
              </button>
            </p>

          </form>

          <div className="secure-note">
            <span>🔒</span>
            Your information is securely stored.
          </div>

        </div>

      </section>

    </main>
  );
}