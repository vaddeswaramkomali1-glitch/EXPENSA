
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Wallet,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import AnimatedButton from "../../components/AnimatedButton";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const { register } = useAuth();
  const { success, error } = useToast();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Enter at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!acceptTerms) {
      newErrors.terms = "Please accept the terms to continue";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const result = await register(
        formData.email.trim(),
        formData.password,
        formData.fullName.trim()
      );

      if (result?.error) {
        error(
          "Registration failed",
          result.error.message || "Please try again."
        );
        return;
      }

      success(
        "Account created!",
        "Your EXPENSA account has been registered."
      );

      navigate("/login");
    } catch (err) {
      error(
        "Something went wrong",
        err.message || "Unable to create your account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* Left Brand Section */}
      <motion.section
        className="register-brand-section"
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="register-brand-content">

          <Link to="/register" className="register-logo">
            <span className="register-logo-icon">
              <Wallet size={25} />
            </span>
            <span>EXPENSA</span>
          </Link>

          <div className="register-brand-message">
            <span className="register-eyebrow">
              START YOUR FINANCIAL JOURNEY
            </span>

            <h1>
              Build better
              <br />
              <span>money habits.</span>
            </h1>

            <p>
              Organize your expenses, plan your budgets,
              track your savings, and make confident
              financial decisions.
            </p>

            <div className="register-benefits">
              <div>
                <ShieldCheck size={19} />
                <span>Private personal workspace</span>
              </div>

              <div>
                <ShieldCheck size={19} />
                <span>Track expenses and savings</span>
              </div>

              <div>
                <ShieldCheck size={19} />
                <span>Understand your spending habits</span>
              </div>
            </div>
          </div>

          <span className="register-brand-footer">
            YOUR FINANCIAL JOURNEY STARTS HERE.
          </span>

          <div className="register-decoration register-decoration-one" />
          <div className="register-decoration register-decoration-two" />

        </div>
      </motion.section>

      {/* Registration Form */}
      <section className="register-form-section">

        <motion.div
          className="register-form-container"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >

          <div className="register-mobile-logo">
            <Wallet size={23} />
            <span>EXPENSA</span>
          </div>

          <div className="register-heading">
            <span className="register-heading-label">
              CREATE YOUR ACCOUNT
            </span>

            <h2>Get started with EXPENSA</h2>

            <p>
              Create your personal account in just a few steps.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>

            {/* Full Name */}
            <div className="register-field">
              <label htmlFor="register-name">Full name</label>

              <div className={`register-input-wrapper ${
                errors.fullName ? "register-input-error" : ""
              }`}>
                <UserRound size={19} />

                <input
                  id="register-name"
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>

              {errors.fullName && (
                <span className="register-error-text">
                  {errors.fullName}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="register-field">
              <label htmlFor="register-email">Email address</label>

              <div className={`register-input-wrapper ${
                errors.email ? "register-input-error" : ""
              }`}>
                <Mail size={19} />

                <input
                  id="register-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>

              {errors.email && (
                <span className="register-error-text">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="register-field">
              <label htmlFor="register-password">Password</label>

              <div className={`register-input-wrapper ${
                errors.password ? "register-input-error" : ""
              }`}>
                <LockKeyhole size={19} />

                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>

              {errors.password && (
                <span className="register-error-text">
                  {errors.password}
                </span>
              )}

              <span className="register-field-hint">
                Use at least 8 characters.
              </span>
            </div>

            {/* Confirm Password */}
            <div className="register-field">
              <label htmlFor="register-confirm-password">
                Confirm password
              </label>

              <div className={`register-input-wrapper ${
                errors.confirmPassword ? "register-input-error" : ""
              }`}>
                <LockKeyhole size={19} />

                <input
                  id="register-confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  className="register-password-toggle"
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
                <span className="register-error-text">
                  {errors.confirmPassword}
                </span>
              )}
            </div>

            {/* Terms */}
            <div className="register-terms-section">
              <label className="register-terms">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(event) => {
                    setAcceptTerms(event.target.checked);
                    setErrors((previous) => ({
                      ...previous,
                      terms: "",
                    }));
                  }}
                />

                <span>
                  I agree to the terms and privacy policy.
                </span>
              </label>

              {errors.terms && (
                <span className="register-error-text">
                  {errors.terms}
                </span>
              )}
            </div>

            {/* Submit */}
            <AnimatedButton
              type="submit"
              variant="primary"
              size="large"
              fullWidth
              loading={loading}
              icon={<ArrowRight size={19} />}
              iconPosition="right"
            >
              Create Account
            </AnimatedButton>

          </form>

          <div className="register-login-link">
            Already have an account?
            {" "}
            <Link to="/login">Sign in</Link>
          </div>

          <div className="register-security-note">
            <ShieldCheck size={16} />
            <span>Your account starts with a private User workspace.</span>
          </div>

        </motion.div>

      </section>
    </div>
  );
}

export default Register;
