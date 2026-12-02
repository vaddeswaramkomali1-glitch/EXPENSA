
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";

import "./Toast.css";

const toastIcons = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

function Toast({
  id,
  type = "success",
  title,
  message,
  onClose,
}) {
  const shouldReduceMotion = useReducedMotion();
  const Icon = toastIcons[type] || Info;

  const animation = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: { opacity: 0, x: 45, scale: 0.92 },
        animate: { opacity: 1, x: 0, scale: 1 },
        exit: { opacity: 0, x: 35, scale: 0.95 },
      };

  return (
    <motion.div
      className={`expensa-toast expensa-toast-${type}`}
      layout
      initial={animation.initial}
      animate={animation.animate}
      exit={animation.exit}
      transition={{ duration: 0.25, ease: "easeOut" }}
      role="status"
      aria-live={type === "error" ? "assertive" : "polite"}
    >
      <div className="expensa-toast-icon">
        <Icon size={21} strokeWidth={2.2} />
      </div>

      <div className="expensa-toast-content">
        {title && (
          <h4 className="expensa-toast-title">{title}</h4>
        )}

        {message && (
          <p className="expensa-toast-message">{message}</p>
        )}
      </div>

      <button
        type="button"
        className="expensa-toast-close"
        onClick={() => onClose?.(id)}
        aria-label="Close notification"
      >
        <X size={17} />
      </button>
    </motion.div>
  );
}

export function ToastContainer({ toasts = [], onClose }) {
  return (
    <div
      className="expensa-toast-container"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            {...toast}
            onClose={onClose}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

export default Toast;
