
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { ToastContainer } from "../components/Toast";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  // Store notification timers so they can be cleared.
  const timersRef = useRef({});

  // Remove one notification.
  const dismissToast = useCallback((id) => {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }

    setToasts((currentToasts) =>
      currentToasts.filter((toast) => toast.id !== id)
    );
  }, []);

  // Remove all notifications.
  const clearToasts = useCallback(() => {
    Object.values(timersRef.current).forEach(clearTimeout);

    timersRef.current = {};
    setToasts([]);
  }, []);

  // Display a new notification.
  const showToast = useCallback(
    ({
      type = "success",
      title,
      message,
      duration = 4500,
    }) => {
      const id =
        `${Date.now()}-${Math.random().toString(36).slice(2)}`;

      const newToast = {
        id,
        type,
        title,
        message,
      };

      setToasts((currentToasts) => [
        ...currentToasts,
        newToast,
      ]);

      // Automatically dismiss after the selected duration.
      // Set duration to 0 to keep the notification visible.
      if (duration > 0) {
        timersRef.current[id] = setTimeout(() => {
          dismissToast(id);
        }, duration);
      }

      return id;
    },
    [dismissToast]
  );

  // Convenient notification methods.
  const success = useCallback(
    (message, title = "Success") =>
      showToast({ type: "success", title, message }),
    [showToast]
  );

  const error = useCallback(
    (message, title = "Something went wrong") =>
      showToast({ type: "error", title, message }),
    [showToast]
  );

  const warning = useCallback(
    (message, title = "Warning") =>
      showToast({ type: "warning", title, message }),
    [showToast]
  );

  const info = useCallback(
    (message, title = "Information") =>
      showToast({ type: "info", title, message }),
    [showToast]
  );

  // Clear all timers when the provider is removed.
  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach(clearTimeout);
      timersRef.current = {};
    };
  }, []);

  const value = {
    toasts,
    showToast,
    success,
    error,
    warning,
    info,
    dismissToast,
    clearToasts,
  };

  return (
    <ToastContext.Provider value={value}>
      {children}

      <ToastContainer
        toasts={toasts}
        onClose={dismissToast}
      />
    </ToastContext.Provider>
  );
}

// Custom hook for using notifications.
export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useToast must be used inside a ToastProvider."
    );
  }

  return context;
}

export default ToastContext;
