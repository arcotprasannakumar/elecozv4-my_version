/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((toastId) => {
    setToasts((currentToasts) =>
      currentToasts.filter((toast) => toast.id !== toastId)
    );
  }, []);

  const showToast = useCallback(
    (message) => {
      const toastId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

      setToasts((currentToasts) => [
        ...currentToasts,
        {
          id: toastId,
          message,
        },
      ]);

      setTimeout(() => {
        removeToast(toastId);
      }, 2500);
    },
    [removeToast]
  );

  const value = useMemo(
    () => ({
      showToast,
    }),
    [showToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed right-4 top-4 z-[100] space-y-3"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className="max-w-xs rounded-2xl border border-[#d8e8f9] bg-white px-4 py-3 text-sm font-medium text-[#1d1d1f] shadow-[0_12px_30px_rgba(15,23,42,0.12)]"
          >
            <div className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#0071e3]">
              Updated
            </div>
            <p>{toast.message}</p>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }

  return context;
}
