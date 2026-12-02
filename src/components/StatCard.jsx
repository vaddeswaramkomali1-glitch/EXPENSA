
import { motion, useReducedMotion } from "motion/react";
import { TrendingUp, TrendingDown } from "lucide-react";

import AnimatedCard from "./AnimatedCard";

import "./StatCard.css";

function StatCard({
  title,
  value,
  icon: Icon,
  change,
  trend,
  description,
  delay = 0,
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();

  const isPositive = trend === "up";
  const isNegative = trend === "down";

  return (
    <AnimatedCard
      className={`expensa-stat-card ${className}`}
      delay={delay}
      hover
      tilt={false}
    >
      <div className="expensa-stat-top">
        <div className="expensa-stat-heading">
          <p className="expensa-stat-title">{title}</p>

          {description && (
            <span className="expensa-stat-description">
              {description}
            </span>
          )}
        </div>

        {Icon && (
          <motion.div
            className="expensa-stat-icon"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.7, rotate: -12 }
            }
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: 0.4,
              delay: delay + 0.1,
            }}
          >
            <Icon size={22} strokeWidth={1.9} />
          </motion.div>
        )}
      </div>

      <div className="expensa-stat-bottom">
        <motion.h3
          className="expensa-stat-value"
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 10 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: delay + 0.15,
          }}
        >
          {value ?? "—"}
        </motion.h3>

        {change && (
          <div
            className={`expensa-stat-change ${
              isPositive
                ? "expensa-stat-positive"
                : isNegative
                  ? "expensa-stat-negative"
                  : "expensa-stat-neutral"
            }`}
          >
            {isPositive && <TrendingUp size={15} />}
            {isNegative && <TrendingDown size={15} />}

            <span>{change}</span>
          </div>
        )}
      </div>
    </AnimatedCard>
  );
}

export default StatCard;
