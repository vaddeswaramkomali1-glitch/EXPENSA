
import { motion, useReducedMotion } from "motion/react";
import {
  ReceiptText,
  Wallet,
  PiggyBank,
  ChartNoAxesCombined,
  Search,
  FolderOpen,
} from "lucide-react";

import AnimatedButton from "./AnimatedButton";

import "./EmptyState.css";

const emptyStateIcons = {
  transactions: ReceiptText,
  accounts: Wallet,
  savings: PiggyBank,
  reports: ChartNoAxesCombined,
  search: Search,
  default: FolderOpen,
};

function EmptyState({
  type = "default",
  title = "Nothing here yet",
  description = "Your information will appear here once you add something.",
  actionLabel,
  onAction,
  icon: CustomIcon,
}) {
  const shouldReduceMotion = useReducedMotion();

  const Icon =
    CustomIcon || emptyStateIcons[type] || emptyStateIcons.default;

  return (
    <motion.div
      className="expensa-empty-state"
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 18 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <motion.div
        className="expensa-empty-illustration"
        animate={
          shouldReduceMotion
            ? {}
            : { y: [0, -7, 0] }
        }
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="expensa-empty-circle expensa-empty-circle-one" />
        <div className="expensa-empty-circle expensa-empty-circle-two" />

        <div className="expensa-empty-icon">
          <Icon size={39} strokeWidth={1.6} />
        </div>
      </motion.div>

      <div className="expensa-empty-content">
        <h3>{title}</h3>

        <p>{description}</p>
      </div>

      {actionLabel && onAction && (
        <AnimatedButton
          variant="primary"
          size="medium"
          onClick={onAction}
        >
          {actionLabel}
        </AnimatedButton>
      )}
    </motion.div>
  );
}

export default EmptyState;
