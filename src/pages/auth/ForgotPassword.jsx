
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Wallet,
  Mail,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import AnimatedButton from "../../components/AnimatedButton";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

import "./ForgotPassword.css";

function ForgotPassword() {
  const { resetPassword } = useAuth();
  const { success, error } = useToast();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setEmailError("Email address is required");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setEmailError("");
    setLoading(true);

    try {
      if (!resetPassword) {
        error(
          "Password recovery is not connected yet",
          "Connect the Supabase password-reset service to continue."
        );
        return;
      }

      const result = await resetPassword(cleanEmail);

      if (result?.error) {
        error(
          "Unable to send reset link",
          result.error.message || "Please try again."
        );
        return;
      }

      setSubmitted(true);
      success(
        "Reset request submitted",
        "Check your email for the next steps."
      );
    } catch (err) {
      error(
        "Something went wrong",
        err.message || "Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">

      {/* Brand Section */}
      <motion.section
        className="forgot-brand-section"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Link to="/login" className="forgot-logo">
          <span className="forgot-logo-icon">
            <Wallet size={25} />
          </span>
          <span>EXPENSA</span>
        </Link>

        <div className="forgot-brand-message">
          <span className="forgot-eyebrow">
            YOUR FINANCIAL JOURNEY
          </span>

          <h1>
            A fresh start
            <br />
            <span>is one step away.</span>
          </h1>

          <p>
            We will help you regain access to your account
            so you can continue managing your finances
            with confidence.
          </p>

          <div className="forgot-security-card">
            <ShieldCheck size={23} />
            <div>
              <strong>Secure account recovery</strong>
              <p>Reset your password using your registered email.</p>
            </div>
          </div>
        </div>

        <span className="forgot-brand-footer">
          SMARTER FINANCES. BETTER TOMORROWS.
        </span>

        <div className="forgot-decoration forgot-decoration-one" />
        <div className="forgot-decoration forgot-decoration-two" />
      </motion.section>

      {/* Recovery Form */}
      <section className="forgot-form-section">

        <motion.div
          className="forgot-form-container"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >

          <div className="forgot-mobile-logo">
            <Wallet size={23} />
            <span>EXPENSA</span>
          </div>

          {!submitted ? (
            <>
              <div className="forgot-icon-circle">
                <Mail size={27} />
              </div>

              <span className="forgot-heading-label">
                ACCOUNT RECOVERY
              </span>

              <h2>Forgot your password?</h2>

              <p className="forgot-description">
                Don't worry. Enter your registered email address
                and we'll send you instructions to reset your password.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="forgot-field">
                  <label htmlFor="forgot-email">
                    Email address
                  </label>

                  <div className={`forgot-input-wrapper ${
                    emailError ? "forgot-input-error" : ""
                  }`}>
                    <Mail size={19} />

                    <input
                      id="forgot-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setEmailError("");
                      }}
                      autoComplete="email"
                    />
                  </div>

                  {emailError && (
                    <span className="forgot-error-text">
                      {emailError}
                    </span>
                  )}
                </div>

                <AnimatedButton
                  type="submit"
                  variant="primary"
                  size="large"
                  fullWidth
                  loading={loading}
                  icon={<ArrowRight size={19} />}
                  iconPosition="right"
                >
                  Send Reset Link
                </AnimatedButton>
              </form>
            </>
          ) : (
            <motion.div
              className="forgot-success-state"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="forgot-success-icon">
                <CheckCircle2 size={34} />
              </div>

              <span className="forgot-heading-label">
                REQUEST SUBMITTED
              </span>

              <h2>Check your inbox</h2>

              <p className="forgot-description">
                If an account exists for <strong>{email}</strong>,
                password-reset instructions will be sent to that address.
                Check your spam folder too.
              </p>

              <button
                type="button"
                className="forgot-try-again"
                onClick={() => setSubmitted(false)}
              >
                Try another email address
              </button>
            </motion.div>
          )}

          <Link to="/login" className="forgot-back-link">
            <ArrowLeft size={17} />
            Back to Sign In
          </Link>

          <div className="forgot-security-note">
            <ShieldCheck size={16} />
            <span>Your account security matters to us.</span>
          </div>

        </motion.div>
      </section>
    </div>
  );
}

export default ForgotPassword;
