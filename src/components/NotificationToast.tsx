import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastItem {
  id: number;
  type: ToastType;
  title: string;
  message?: string;
}

interface ToastContextValue {
  showToast: (opts: { type?: ToastType; title: string; message?: string }) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TYPE_CONFIG: Record<
  ToastType,
  { icon: typeof CheckCircle2; accent: string; ring: string }
> = {
  success: { icon: CheckCircle2, accent: 'text-emerald-600', ring: 'border-emerald-200' },
  error: { icon: AlertTriangle, accent: 'text-rose-600', ring: 'border-rose-200' },
  warning: { icon: AlertTriangle, accent: 'text-amber-600', ring: 'border-amber-200' },
  info: { icon: Info, accent: 'text-[#087FC4]', ring: 'border-[#087FC4]/25' },
};

let toastCounter = 0;

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    ({ type = 'info', title, message }: { type?: ToastType; title: string; message?: string }) => {
      const id = ++toastCounter;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, message }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast]
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Animated toast stack */}
      <div
        aria-live="polite"
        className="fixed top-4 right-4 z-[120] flex flex-col gap-2.5 w-[calc(100vw-2rem)] sm:w-[360px] pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((toast) => {
            const { icon: Icon, accent, ring } = TYPE_CONFIG[toast.type];
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, x: 40, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 32, scale: 0.97 }}
                transition={{ duration: 0.32, ease: EASE_PREMIUM }}
                className={`pointer-events-auto flex items-start gap-3 bg-white border ${ring} rounded-lg shadow-[0_16px_44px_rgba(11,35,69,0.16)] p-3.5`}
              >
                <div className={`shrink-0 mt-0.5 ${accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#0B2345] leading-snug">
                    {toast.title}
                  </p>
                  {toast.message && (
                    <p className="mt-0.5 text-[13px] text-[#64748B] leading-snug">
                      {toast.message}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Dismiss notification"
                  className="shrink-0 text-slate-400 hover:text-[#0B2345] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

