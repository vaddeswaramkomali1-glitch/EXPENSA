
import { useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import { X } from "lucide-react";

import "./Modal.css";

function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "medium",
  showCloseButton = true,
  closeOnOverlay = true,
}) {
  const shouldReduceMotion = useReducedMotion();

  // Close modal when Escape key is pressed.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Prevent background scrolling while modal is open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const handleOverlayClick = (event) => {
    if (
      closeOnOverlay &&
      event.target === event.currentTarget
    ) {
      onClose?.();
    }
  };

  const animation = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: { opacity: 0, scale: 0.94, y: 18 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.96, y: 10 },
      };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="expensa-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={handleOverlayClick}
        >
          <motion.section
            className={`expensa-modal expensa-modal-${size}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="expensa-modal-title"
            initial={animation.initial}
            animate={animation.animate}
            exit={animation.exit}
            transition={{
              duration: shouldReduceMotion ? 0.15 : 0.28,
              ease: "easeOut",
            }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="expensa-modal-header">
              <div className="expensa-modal-heading">
                {title && (
                  <h2 id="expensa-modal-title">{title}</h2>
                )}

                {description && (
                  <p>{description}</p>
                )}
              </div>

              {showCloseButton && (
                <button
                  type="button"
                  className="expensa-modal-close"
                  onClick={onClose}
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <div className="expensa-modal-body">
              {children}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Modal;
