
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  Wallet,
  ShieldCheck,
  UserRound,
  CheckCircle2,
} from "lucide-react";

import AnimatedButton from "../../components/AnimatedButton";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { supabase } from "../../services/supabase";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const { login, logout, updateProfile } = useAuth();
  const { success, error } = useToast();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [selectedRole, setSelectedRole] = useState("user");
  const [showPassword, setShowPassword] = useState(false);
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

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const result = await login(
        formData.email.trim(),
        formData.password
      );

      if (result?.error || !result?.user) {
        error(
          "Login failed",
          result?.error?.message || "Please check your login details."
        );
        return;
      }

      // Fetch the actual role from Supabase.
      const { data: userProfile, error: profileError } =
        await supabase
          .from("profiles")
          .select("*")
          .eq("id", result.user.id)
          .single();

      if (profileError || !userProfile) {
        await logout();

        error(
          "Profile not found",
          "Your account profile could not be verified."
        );
        return;
      }

      // Verify the selected login type.
      if (userProfile.role !== selectedRole) {
        await logout();

        error(
          "Access denied",
          `This account is not registered as ${selectedRole === "admin" ? "an administrator" : "a user"}. Please select the correct login option.`
        );
        return;
      }

      // Update the AuthContext profile for role-based routing.
      updateProfile(userProfile);

      success(
        "Welcome back!",
        `${selectedRole === "admin" ? "Administrator" : "User"} login successful.`
      );

      navigate(
        selectedRole === "admin" ? "/admin" : "/dashboard",
        { replace: true }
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
    <div className="login-page">

      {/* LEFT BRAND SECTION */}
      <motion.section
        className="login-brand-section"
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="login-brand-content">

          <Link to="/login" className="login-logo">
            <span className="login-logo-icon">
              <Wallet size={25} />
            </span>
            <span>EXPENSA</span>
          </Link>

          <div className="login-brand-message">
            <span className="login-eyebrow">
              YOUR MONEY. YOUR CONTROL.
            </span>

            <h1>
              Make every
              <br />
              <span>rupee count.</span>
            </h1>

            <p>
              Take control of your finances with a smarter,
              simpler way to track spending, manage budgets,
              and build your savings.
            </p>
          </div>

          <div className="login-feature-card">
            <div className="login-feature-icon">
              <ShieldCheck size={23} />
            </div>

            <div>
              <strong>Your finances, protected.</strong>
              <p>Private financial management in one place.</p>
            </div>
          </div>

          <div className="login-decoration login-decoration-one" />
          <div className="login-decoration login-decoration-two" />

          <span className="login-brand-footer">
            SMARTER FINANCES. BETTER TOMORROWS.
          </span>

        </div>
      </motion.section>

      {/* RIGHT LOGIN SECTION */}
      <section className="login-form-section">

        <motion.div
          className="login-form-container"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
        >

          <div className="login-mobile-logo">
            <Wallet size={23} />
            <span>EXPENSA</span>
          </div>

          <div className="login-heading">
            <span className="login-welcome-label">
              WELCOME BACK
            </span>

            <h2>Sign in to EXPENSA</h2>

            <p>
              Choose your account type and access your workspace.
            </p>
          </div>

          {/* ACCOUNT TYPE SELECTION */}
          <div className="login-role-section">
            <label className="login-role-heading">
              Select your account type
            </label>

            <div className="login-role-options">

              <button
                type="button"
                className={`login-role-card ${
                  selectedRole === "user" ? "selected" : ""
                }`}
                onClick={() => setSelectedRole("user")}
                aria-pressed={selectedRole === "user"}
              >
                <span className="login-role-icon">
                  <UserRound size={23} />
                </span>

                <span className="login-role-text">
                  <strong>User Login</strong>
                  <small>Personal workspace</small>
                </span>

                {selectedRole === "user" && (
                  <CheckCircle2 className="login-role-check" size={19} />
                )}
              </button>

              <button
                type="button"
                className={`login-role-card ${
                  selectedRole === "admin" ? "selected" : ""
                }`}
                onClick={() => setSelectedRole("admin")}
                aria-pressed={selectedRole === "admin"}
              >
                <span className="login-role-icon admin-icon">
                  <ShieldCheck size={23} />
                </span>

                <span className="login-role-text">
                  <strong>Admin Login</strong>
                  <small>Management workspace</small>
                </span>

                {selectedRole === "admin" && (
                  <CheckCircle2 className="login-role-check" size={19} />
                )}
              </button>

            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>

            {/* EMAIL */}
            <div className="login-field">
              <label htmlFor="login-email">
                Email address
              </label>

              <div className={`login-input-wrapper ${
                errors.email ? "login-input-error" : ""
              }`}>
                <Mail size={19} />

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>

              {errors.email && (
                <span className="login-error-text">
                  {errors.email}
                </span>
              )}
            </div>

            {/* PASSWORD */}
            <div className="login-field">
              <div className="login-password-label">
                <label htmlFor="login-password">
                  Password
                </label>

                <Link to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

              <div className={`login-input-wrapper ${
                errors.password ? "login-input-error" : ""
              }`}>
                <LockKeyhole size={19} />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="login-password-toggle"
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
                <span className="login-error-text">
                  {errors.password}
                </span>
              )}
            </div>

            {/* REMEMBER ME */}
            <label className="login-remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

            {/* SUBMIT */}
            <AnimatedButton
              type="submit"
              variant="primary"
              size="large"
              fullWidth
              loading={loading}
              icon={<ArrowRight size={19} />}
              iconPosition="right"
            >
              {loading
                ? "Verifying account..."
                : `Sign In as ${selectedRole === "admin" ? "Admin" : "User"}`}
            </AnimatedButton>

          </form>

          <div className="login-register-link">
            Don't have an account?{" "}
            <Link to="/register">Create an account</Link>
          </div>

          <div className="login-security-note">
            <ShieldCheck size={16} />
            <span>Your information is kept private and secure.</span>
          </div>

        </motion.div>

      </section>
    </div>
  );
}

export default Login;
