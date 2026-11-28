import React from 'react';

export interface ToastMessage {
  id: number;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

/**
 * Toast notification inheriting Block A popup tokens (bg-white, radius 12px, shadow-popup, Roboto 14px).
 */
export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast fixed bottom-[20px] left-1/2 z-50 bg-white border border-[var(--color-gray-20)] rounded-[12px] px-[16px] py-[12px] flex items-center gap-[14px] text-[14px] leading-[1.3] text-[var(--color-text-dark)] max-w-[calc(100vw-32px)]"
      style={{ boxShadow: 'var(--shadow-popup)' }}
    >
      <span className="truncate">{toast.text}</span>

      {toast.actionLabel && toast.onAction && (
        <button
          type="button"
          onClick={() => {
            toast.onAction?.();
            onClose();
          }}
          className="p-0 border-0 bg-transparent text-[14px] font-medium text-[var(--color-blue-accent)] hover:text-[var(--color-blue-hover)] transition-colors cursor-pointer shrink-0"
        >
          {toast.actionLabel}
        </button>
      )}
    </div>
  );
};
