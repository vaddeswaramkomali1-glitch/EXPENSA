
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import "./AnimatedBackground.css";

const particles = [
  { x: "8%", y: "18%", size: 5, delay: 0 },
  { x: "22%", y: "76%", size: 4, delay: 1 },
  { x: "42%", y: "28%", size: 6, delay: 2 },
  { x: "65%", y: "70%", size: 4, delay: 0.8 },
  { x: "83%", y: "22%", size: 5, delay: 1.5 },
  { x: "92%", y: "78%", size: 6, delay: 2.5 },
  { x: "52%", y: "90%", size: 4, delay: 1.2 },
  { x: "13%", y: "48%", size: 3, delay: 2.2 },
];

export default function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="expensa-background"
      aria-hidden="true"
    >
      {/* Main gradient background */}
      <div className="background-base" />

      {/* Large animated emerald glow */}
      <motion.div
        className="background-orb orb-one"
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 45, -20, 0],
                y: [0, -35, 25, 0],
                scale: [1, 1.12, 0.95, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary jade glow */}
      <motion.div
        className="background-orb orb-two"
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, -35, 25, 0],
                y: [0, 30, -25, 0],
                scale: [1, 0.9, 1.1, 1],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Soft lime accent */}
      <motion.div
        className="background-orb orb-three"
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 20, -15, 0],
                y: [0, -20, 15, 0],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Decorative floating particles */}
      {!shouldReduceMotion && (
        <div className="background-particles">
          {particles.map((particle, index) => (
            <motion.span
              key={index}
              className="background-particle"
              style={{
                left: particle.x,
                top: particle.y,
                width: particle.size,
                height: particle.size,
              }}
              animate={{
                y: [0, -18, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 4 + index % 3,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Fine decorative grid */}
      <div className="background-grid" />
    </div>
  );
}
