
import React, { useRef } from "react";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring
} from "motion/react";

import "./AnimatedCard.css";

export default function AnimatedCard({
  children,
  className = "",
  delay = 0,
  hover = true,
  tilt = true,
  clickable = false,
  onClick,
  padding = "24px",
  ...props
}) {
  const cardRef = useRef(null);

  const shouldReduceMotion = useReducedMotion();

  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);

  const rotateX = useSpring(rotateXValue, {
    stiffness: 180,
    damping: 22
  });

  const rotateY = useSpring(rotateYValue, {
    stiffness: 180,
    damping: 22
  });

  const handlePointerMove = (event) => {
    if (
      shouldReduceMotion ||
      !tilt ||
      !hover ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const bounds =
      cardRef.current?.getBoundingClientRect();

    if (!bounds) return;

    const x =
      (event.clientX - bounds.left) / bounds.width;

    const y =
      (event.clientY - bounds.top) / bounds.height;

    rotateYValue.set((x - 0.5) * 8);
    rotateXValue.set((0.5 - y) * 8);
  };

  const handlePointerLeave = () => {
    rotateXValue.set(0);
    rotateYValue.set(0);
  };

  const handleKeyDown = (event) => {
    if (!clickable || !onClick) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick(event);
    }
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
      scale: shouldReduceMotion ? 1 : 0.98
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1
    }
  };

  return (
    <motion.div
      ref={cardRef}
      className={`
        expensa-card
        ${hover ? "expensa-card-hover" : ""}
        ${clickable ? "expensa-card-clickable" : ""}
        ${className}
      `}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.65,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={
        hover && !shouldReduceMotion
          ? {
              y: -6,
              scale: 1.01
            }
          : {}
      }
      style={{
        padding,
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        transformPerspective: 900
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={clickable ? onClick : undefined}
      onKeyDown={handleKeyDown}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      {...props}
    >
      <span
        className="expensa-card-glow"
        aria-hidden="true"
      />

      <div className="expensa-card-content">
        {children}
      </div>
    </motion.div>
  );
}
