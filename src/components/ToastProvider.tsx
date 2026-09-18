import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { CheckCircle2, Info, XCircle, X } from 'lucide-react'
import { cn } from '../lib/utils'

type ToastKind = 'success' | 'error' | 'info'
type Toast = { id: string; kind: ToastKind; title: string; description?: string }
type ToastContextValue = { showToast: (kind: ToastKind, title: string, description?: string) => void }

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const showToast = useCallback((kind: ToastKind, title: string, description?: string) => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, kind, title, description }])
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 4500)
  }, [])
  const icons = { success: CheckCircle2, error: XCircle, info: Info }
  return <ToastContext.Provider value={{ showToast }}>
    {children}
    <div className="fixed right-4 top-4 z-[100] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => {
        const Icon = icons[toast.kind]
        return <div key={toast.id} className={cn('animate-in slide-in-from-top-3 flex items-start gap-3 rounded-xl border bg-popover p-4 text-popover-foreground shadow-lg', toast.kind === 'success' && 'border-primary/30', toast.kind === 'error' && 'border-destructive/40')} role="status">
          <Icon className={cn('mt-0.5 shrink-0', toast.kind === 'success' ? 'text-primary' : toast.kind === 'error' ? 'text-destructive' : 'text-muted-foreground')} size={19} />
          <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{toast.title}</p>{toast.description && <p className="mt-1 text-sm text-muted-foreground">{toast.description}</p>}</div>
          <button className="rounded-md p-1 text-muted-foreground transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))} aria-label="Dismiss notification"><X size={16} /></button>
        </div>
      })}
    </div>
  </ToastContext.Provider>
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}
