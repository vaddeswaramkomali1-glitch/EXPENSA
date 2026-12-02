
import { motion } from "motion/react";
import { LoaderCircle, Check } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import "./AnimatedButton.css";

export default function AnimatedButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "medium",
  icon = null,
  iconPosition = "left",
  loading = false,
  success = false,
  disabled = false,
  fullWidth = false,
  className = "",
  title,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();

  const isDisabled = disabled || loading;

  const variants = {
    primary: "animated-button-primary",
    secondary: "animated-button-secondary",
    outline: "animated-button-outline",
    danger: "animated-button-danger",
    ghost: "animated-button-ghost",
  };

  const sizes = {
    small: "animated-button-small",
    medium: "animated-button-medium",
    large: "animated-button-large",
  };

  // Icons are React elements, not component names.
  const renderIcon = (element) => {
    if (!element) return null;

    return typeof element === "function"
      ? (() => {
          const IconComponent = element;
          return <IconComponent size={18} />;
        })()
      : element;
  };

  return (
    <motion.button
      type={type}
      title={title}
      disabled={isDisabled}
      onClick={onClick}
      className={[
        "animated-button",
        variants[variant] || variants.primary,
        sizes[size] || sizes.medium,
        fullWidth ? "animated-button-full" : "",
        className,
      ].filter(Boolean).join(" ")}
      whileHover={
        shouldReduceMotion || isDisabled
          ? undefined
          : { y: -2, scale: 1.02 }
      }
      whileTap={
        shouldReduceMotion || isDisabled
          ? undefined
          : { scale: 0.97 }
      }
      transition={{ duration: 0.2 }}
      aria-busy={loading}
      {...props}
    >
      {loading ? (
        <LoaderCircle className="animated-button-spinner" size={18} />
      ) : success ? (
        <Check size={18} />
      ) : (
        <>
          {iconPosition === "left" && renderIcon(icon)}
          <span>{children}</span>
          {iconPosition === "right" && renderIcon(icon)}
        </>
      )}
    </motion.button>
  );
}
