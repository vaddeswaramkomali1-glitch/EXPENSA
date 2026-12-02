
import React from "react";
import {
  motion,
  useReducedMotion
} from "motion/react";

import "./LoadingScreen.css";

export default function LoadingScreen({
  message = "Preparing your financial space...",
  fullScreen = true
}) {
  const shouldReduceMotion = useReducedMotion();

  const transition = shouldReduceMotion
    ? { duration: 0.01 }
    : {
        duration: 1.8,
        repeat: Infinity,
        ease: "easeInOut",
      };

  return (
    <motion.div
      className={`expensa-loader ${
        fullScreen ? "loader-fullscreen" : "loader-inline"
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      role="status"
      aria-live="polite"
    >
      <div className="loader-content">

        {/* Animated logo */}

        <motion.div
          className="loader-logo"
          animate={
            shouldReduceMotion
              ? {}
              : {
                  scale: [1, 1.06, 1],
                  rotate: [0, 2, -2, 0],
                }
          }
          transition={transition}
        >
          <motion.div
            className="loader-logo-glow"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    opacity: [0.35, 0.85, 0.35],
                    scale: [0.9, 1.15, 0.9],
                  }
            }
            transition={transition}
          />

          <span className="loader-logo-letter">E</span>
        </motion.div>

        {/* Brand name */}

        <motion.h1
          className="loader-brand"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
        >
          EXPENSA
        </motion.h1>

        <motion.p
          className="loader-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          Spend Wisely. Save Responsibly. Build Tomorrow.
        </motion.p>

        {/* Animated progress indicator */}

        <div
          className="loader-track"
          aria-hidden="true"
        >
          <motion.div
            className="loader-progress"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={
              shouldReduceMotion
                ? { duration: 0.01 }
                : {
                    duration: 2.2,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 0.15,
                  }
            }
          />
        </div>

        <motion.p
          className="loader-message"
          animate={
            shouldReduceMotion
              ? {}
              : { opacity: [0.55, 1, 0.55] }
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {message}
        </motion.p>

      </div>

      {/* Decorative background circles */}

      {!shouldReduceMotion && (
        <>
          <motion.div
            className="loader-decoration decoration-one"
            animate={{
              y: [0, -18, 0],
              rotate: [0, 12, 0],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="loader-decoration decoration-two"
            animate={{
              y: [0, 20, 0],
              rotate: [0, -10, 0],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </>
      )}
    </motion.div>
  );
}
