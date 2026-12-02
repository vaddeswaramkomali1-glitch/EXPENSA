
import React from "react";
import {
  motion,
  useReducedMotion
} from "motion/react";
import "./PageTransition.css";

export default function PageTransition({
  children,
  pageKey,
  className = ""
}) {
  const shouldReduceMotion = useReducedMotion();

  const variants = {
    initial: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
      scale: shouldReduceMotion ? 1 : 0.99,
      filter: shouldReduceMotion ? "none" : "blur(3px)",
    },

    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
    },

    exit: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : -10,
      scale: shouldReduceMotion ? 1 : 0.995,
      filter: shouldReduceMotion ? "none" : "blur(2px)",
    },
  };

  return (
    <motion.main
      key={pageKey}
      className={`page-transition ${className}`}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.42,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.main>
  );
}
