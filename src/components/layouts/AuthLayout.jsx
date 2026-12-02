
import { motion } from "motion/react";
import {
  ShieldCheck,
  TrendingUp,
  Wallet,
  Sparkles,
} from "lucide-react";

import AnimatedBackground from "../components/AnimatedBackground";
import PageTransition from "../components/PageTransition";

import "./AuthLayout.css";

function AuthLayout({
  children,
  title = "Welcome to EXPENSA",
  subtitle = "Take control of your financial future.",
}) {
  return (
    <div className="expensa-auth-layout">
      <AnimatedBackground />

      <div className="expensa-auth-container">

        {/* Left promotional section */}
        <motion.section
          className="expensa-auth-showcase"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="expensa-auth-brand">
            <div className="expensa-auth-brand-logo">
              E
            </div>

            <span>EXPENSA</span>
          </div>

          <div className="expensa-auth-showcase-content">
            <div className="expensa-auth-eyebrow">
              <Sparkles size={15} />
              SMARTER FINANCIAL LIVING
            </div>

            <h1>
              Your money.
              <br />
              Your <span>control.</span>
              <br />
              Your future.
            </h1>

            <p>
              A smarter way to track expenses, manage
              budgets, build savings and understand
              your financial journey.
            </p>

            <div className="expensa-auth-features">
              <div className="expensa-auth-feature">
                <span className="expensa-auth-feature-icon">
                  <Wallet size={19} />
                </span>

                <div>
                  <strong>Manage everything</strong>
                  <small>
                    Keep all your accounts organized.
                  </small>
                </div>
              </div>

              <div className="expensa-auth-feature">
                <span className="expensa-auth-feature-icon">
                  <TrendingUp size={19} />
                </span>

                <div>
                  <strong>Understand your spending</strong>
                  <small>
                    Discover where your money goes.
                  </small>
                </div>
              </div>

              <div className="expensa-auth-feature">
                <span className="expensa-auth-feature-icon">
                  <ShieldCheck size={19} />
                </span>

                <div>
                  <strong>Private financial workspace</strong>
                  <small>
                    Your financial information stays protected.
                  </small>
                </div>
              </div>
            </div>
          </div>

          <div className="expensa-auth-showcase-footer">
            <span>Designed for better financial habits.</span>
            <span>© {new Date().getFullYear()} EXPENSA</span>
          </div>
        </motion.section>

        {/* Right authentication section */}
        <section className="expensa-auth-form-section">
          <div className="expensa-auth-mobile-brand">
            <div className="expensa-auth-brand-logo">
              E
            </div>
            <span>EXPENSA</span>
          </div>

          <PageTransition>
            <div className="expensa-auth-form-wrapper">
              <div className="expensa-auth-form-heading">
                <h2>{title}</h2>
                <p>{subtitle}</p>
              </div>

              <div className="expensa-auth-form-content">
                {children}
              </div>
            </div>
          </PageTransition>
        </section>
      </div>
    </div>
  );
}

export default AuthLayout;
