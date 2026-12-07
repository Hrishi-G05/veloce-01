import React from 'react';

export interface ToastData {
  id: number;
  colorwayName: string;
  sku: string;
  ukSize: string;
  euSize: string;
  bagCount: number;
}

interface ToastProps {
  toast: ToastData | null;
  onDismiss: () => void;
  onViewBag: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  toast,
  onDismiss,
  onViewBag,
}) => {
  if (!toast) return null;

  return (
    <div
      className="toast-region"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div className="toast-card">
        <div>
          <div className="toast-tag">Added to Bag · Total {toast.bagCount}</div>
          <p className="toast-title">Veloce 01 — {toast.colorwayName}</p>
          <p className="toast-meta">
            UK {toast.ukSize} / EU {toast.euSize} · {toast.sku}
          </p>
          <button type="button" className="toast-view-btn" onClick={onViewBag}>
            View Bag ({toast.bagCount})
          </button>
        </div>
        <button
          type="button"
          className="toast-close"
          onClick={onDismiss}
          aria-label="Dismiss bag notification"
        >
          ×
        </button>
      </div>
    </div>
  );
};
