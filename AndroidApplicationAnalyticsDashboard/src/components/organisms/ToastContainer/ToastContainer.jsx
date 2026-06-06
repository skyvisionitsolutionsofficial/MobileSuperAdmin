import { useToast } from '@/context/ToastContext.jsx';
import { CheckCircle, AlertCircle, Info, X } from '@/utils/icons.jsx';
import { cn } from '@/utils/classNames.js';

const TOAST_STYLES = {
  success: { bg: 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800', icon: CheckCircle, iconClass: 'text-success' },
  error:   { bg: 'bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800',         icon: AlertCircle, iconClass: 'text-danger' },
  info:    { bg: 'bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800',     icon: Info,        iconClass: 'text-primary' },
  warning: { bg: 'bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800', icon: AlertCircle, iconClass: 'text-warning' },
};

export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map(toast => {
        const style = TOAST_STYLES[toast.variant] || TOAST_STYLES.info;
        const IconComp = style.icon;
        return (
          <div
            key={toast.id}
            role="alert"
            className={cn(
              'flex items-start gap-3 px-4 py-3 rounded-xl border shadow-lg animate-slide-up',
              style.bg
            )}
          >
            <IconComp size={16} className={cn('flex-shrink-0 mt-0.5', style.iconClass)} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">{toast.title}</p>
              {toast.message && (
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">{toast.message}</p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 flex-shrink-0"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
