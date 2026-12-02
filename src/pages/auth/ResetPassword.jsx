
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Wallet,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import AnimatedButton from "../../components/AnimatedButton";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

import "./ResetPassword.css";

function ResetPassword() {
  const navigate = useNavigate();

  const { updatePassword } = useAuth();
  const { success, error } = useToast();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!password) {
      newErrors.password = "New password is required";
    } else if (password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      if (!updatePassword) {
        error(
          "Password reset is not connected yet",
          "Connect the Supabase password update service first."
        );
        return;
      }

      const result = await updatePassword(password);

      if (result?.error) {
        error(
          "Unable to update password",
          result.error.message || "Please try again."
        );
        return;
      }

      setCompleted(true);

      success(
        "Password updated!",
        "Your new password has been saved."
      );
    } catch (err) {
      error(
        "Something went wrong",
        err.message || "Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reset-page">

      {/* Brand Section */}
      <motion.section
        className="reset-brand-section"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Link to="/login" className="reset-logo">
          <span className="reset-logo-icon">
            <Wallet size={25} />
          </span>
          <span>EXPENSA</span>
        </Link>

        <div className="reset-brand-message">
          <span className="reset-eyebrow">
            SECURE ACCOUNT ACCESS
          </span>

          <h1>
            Protect your
            <br />
            <span>financial future.</span>
          </h1>

          <p>
            Create a strong new password and continue
            managing your money with confidence.
          </p>

          <div className="reset-security-card">
            <ShieldCheck size={23} />
            <div>
              <strong>Your account, your control.</strong>
              <p>Choose a password that is difficult to guess.</p>
            </div>
          </div>
        </div>

        <span className="reset-brand-footer">
          SMARTER FINANCES. BETTER TOMORROWS.
        </span>

        <div className="reset-decoration reset-decoration-one" />
        <div className="reset-decoration reset-decoration-two" />
      </motion.section>

      {/* Password Form */}
      <section className="reset-form-section">

        <motion.div
          className="reset-form-container"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >

          <div className="reset-mobile-logo">
            <Wallet size={23} />
            <span>EXPENSA</span>
          </div>

          {!completed ? (
            <>
              <div className="reset-icon-circle">
                <LockKeyhole size={27} />
              </div>

              <span className="reset-heading-label">
                PASSWORD RECOVERY
              </span>

              <h2>Create a new password</h2>

              <p className="reset-description">
                Enter your new password below. Make sure it is
                at least 8 characters long.
              </p>

              <form onSubmit={handleSubmit} noValidate>

                {/* New Password */}
                <div className="reset-field">
                  <label htmlFor="new-password">
                    New password
                  </label>

                  <div className={`reset-input-wrapper ${
                    errors.password ? "reset-input-error" : ""
                  }`}>
                    <LockKeyhole size={19} />

                    <input
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setErrors((previous) => ({
                          ...previous,
                          password: "",
                        }));
                      }}
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="reset-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>

                  {errors.password && (
                    <span className="reset-error-text">
                      {errors.password}
                    </span>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="reset-field">
                  <label htmlFor="confirm-new-password">
                    Confirm new password
                  </label>

                  <div className={`reset-input-wrapper ${
                    errors.confirmPassword ? "reset-input-error" : ""
                  }`}>
                    <LockKeyhole size={19} />

                    <input
                      id="confirm-new-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter new password"
                      value={confirmPassword}
                      onChange={(event) => {
                        setConfirmPassword(event.target.value);
                        setErrors((previous) => ({
                          ...previous,
                          confirmPassword: "",
                        }));
                      }}
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="reset-password-toggle"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      aria-label={
                        showConfirmPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>

                  {errors.confirmPassword && (
                    <span className="reset-error-text">
                      {errors.confirmPassword}
                    </span>
                  )}
                </div>

                <div className="reset-password-hint">
                  <ShieldCheck size={16} />
                  Use a unique password that you don't use elsewhere.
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
                  Update Password
                </AnimatedButton>

              </form>
            </>
          ) : (
            <motion.div
              className="reset-success-state"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="reset-success-icon">
                <CheckCircle2 size={35} />
              </div>

              <span className="reset-heading-label">
                PASSWORD UPDATED
              </span>

              <h2>You're all set!</h2>

              <p className="reset-description">
                Your password has been changed successfully.
                You can now sign in using your new password.
              </p>

              <AnimatedButton
                variant="primary"
                size="large"
                fullWidth
                onClick={() => navigate("/login")}
                icon={<ArrowRight size={19} />}
                iconPosition="right"
              >
                Go to Sign In
              </AnimatedButton>
            </motion.div>
          )}

          {!completed && (
            <Link to="/login" className="reset-back-link">
              Back to Sign In
            </Link>
          )}

          <div className="reset-security-note">
            <ShieldCheck size={16} />
            <span>Your account security matters to us.</span>
          </div>

        </motion.div>
      </section>
    </div>
  );
}

export default ResetPassword;
