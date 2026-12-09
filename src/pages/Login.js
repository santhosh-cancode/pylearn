import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Code, Lock, LogIn, Mail } from "lucide-react";
import { isValidEmail, useAuth } from "../context/AuthContext";

function Login() {
  const { currentUser, authLoading, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!authLoading && currentUser) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Failed to log in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-badge">
            <Code size={22} />
          </div>
          <div>
            <h1>PyStudy</h1>
            <span>Interactive Python Lab</span>
          </div>
        </div>

        <div className="auth-header">
          <p className="welcome-text">WELCOME BACK</p>
          <h2>Log in to your workspace</h2>
          <p className="auth-subtitle">
            Continue your Python lessons, quizzes, tasks, and debugging practice.
          </p>
        </div>

        {error && (
          <div className="feedback-banner error" role="alert">
            {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label className="auth-field">
            <span>Email Address</span>
            <div className="auth-input-wrap">
              <Mail size={17} />
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
              />
            </div>
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className="auth-input-wrap">
              <Lock size={17} />
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={submitting}
              />
            </div>
          </label>

          <div className="auth-row-end">
            <Link to="/forgot-password" className="auth-link auth-forgot-link">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            className="primary-cta auth-submit"
            disabled={submitting}
          >
            <LogIn size={17} />
            <span>{submitting ? "Logging in..." : "Log In"}</span>
          </button>
        </form>

        <p className="auth-footer-text">
          New to PyStudy?{" "}
          <Link to="/register" className="auth-link">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
