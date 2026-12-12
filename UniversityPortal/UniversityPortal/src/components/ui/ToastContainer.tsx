import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { ToastMessage } from '../../types/portal';

const ICON_MAP: Record<ToastMessage['type'], React.ReactNode> = {
  success: <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />,
  error: <AlertCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />,
  info: <Info className="h-5 w-5 text-blue-600" aria-hidden="true" />,
};

const BORDER_MAP: Record<ToastMessage['type'], string> = {
  success: 'border-emerald-200',
  error: 'border-rose-200',
  info: 'border-blue-200',
};

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = usePortal();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`pointer-events-auto flex items-center gap-3 rounded-xl border bg-white px-4 py-3 shadow-lg ${BORDER_MAP[toast.type]}`}
        >
          <div className="shrink-0">{ICON_MAP[toast.type]}</div>
          <p className="min-w-0 flex-1 text-sm font-medium text-slate-900">{toast.message}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
