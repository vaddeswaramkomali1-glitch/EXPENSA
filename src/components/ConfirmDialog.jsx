
import { motion, useReducedMotion } from "motion/react";
import { AlertTriangle, X } from "lucide-react";

import AnimatedButton from "./AnimatedButton";
import Modal from "./Modal";

import "./ConfirmDialog.css";

function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger",
  loading = false,
}) {
  const shouldReduceMotion = useReducedMotion();

  const handleConfirm = () => {
    if (!loading) {
      onConfirm?.();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title=""
      size="small"
      showCloseButton={false}
      closeOnOverlay={!loading}
    >
      <motion.div
        className="expensa-confirm-dialog"
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 10 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <button
          type="button"
          className="expensa-confirm-close"
          onClick={onClose}
          disabled={loading}
          aria-label="Close confirmation"
        >
          <X size={19} />
        </button>

        <div
          className={`expensa-confirm-icon expensa-confirm-${variant}`}
        >
          <AlertTriangle size={27} strokeWidth={2} />
        </div>

        <h2 className="expensa-confirm-title">
          {title}
        </h2>

        <p className="expensa-confirm-message">
          {message}
        </p>

        <div className="expensa-confirm-actions">
          <AnimatedButton
            variant="outline"
            size="medium"
            onClick={onClose}
            disabled={loading}
          >
            {cancelText}
          </AnimatedButton>

          <AnimatedButton
            variant={variant === "danger" ? "danger" : "primary"}
            size="medium"
            onClick={handleConfirm}
            loading={loading}
          >
            {confirmText}
          </AnimatedButton>
        </div>
      </motion.div>
    </Modal>
  );
}

export default ConfirmDialog;
