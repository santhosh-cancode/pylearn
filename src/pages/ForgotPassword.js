import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ArrowLeft, Code, Mail, Send } from "lucide-react";
import { isValidEmail, useAuth } from "../context/AuthContext";

function ForgotPassword() {
  const { currentUser, authLoading, resetPassword } = useAuth();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!authLoading && currentUser) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      await resetPassword(email);
      setMessage(
        "Password reset email sent! Check your inbox (and spam folder) to reset your password."
      );
    } catch (err) {
      setError(
        err.message || "Failed to send password reset email. Please try again."
      );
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
          <p className="welcome-text">ACCOUNT RECOVERY</p>
          <h2>Reset your password</h2>
          <p className="auth-subtitle">
            Enter your registered email address and we will send you a password reset link.
          </p>
        </div>

        {error && (
          <div className="feedback-banner error" role="alert">
            {error}
          </div>
        )}

        {message && (
          <div className="feedback-banner success" role="status">
            {message}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label className="auth-field">
            <span>Registered Email Address</span>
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

          <button
            type="submit"
            className="primary-cta auth-submit"
            disabled={submitting}
          >
            <Send size={17} />
            <span>{submitting ? "Sending email..." : "Send Reset Link"}</span>
          </button>
        </form>

        <p className="auth-footer-text">
          <Link to="/login" className="auth-link auth-back-link">
            <ArrowLeft size={15} />
            <span>Back to Login</span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
