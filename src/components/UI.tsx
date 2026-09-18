import { forwardRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../lib/utils'

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'; children: ReactNode }>(({ className, variant = 'primary', loading, disabled, children, ...props }, ref) => (
  <button ref={ref} disabled={disabled || loading} className={cn('inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50', variant === 'primary' && 'bg-primary text-primary-foreground shadow-sm hover:-translate-y-0.5 hover:shadow-md', variant === 'secondary' && 'border bg-card text-card-foreground shadow-sm hover:-translate-y-0.5 hover:bg-accent hover:shadow-md', variant === 'ghost' && 'text-muted-foreground hover:bg-accent hover:text-accent-foreground', variant === 'destructive' && 'bg-destructive text-destructive-foreground hover:-translate-y-0.5 hover:shadow-md', className)} {...props}>
    {loading && <Loader2 className="animate-spin" size={16} />}<span>{children}</span>
  </button>
))
Button.displayName = 'Button'

export function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: ReactNode }) {
  return <div className="space-y-2"><label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label>{children}{error && <p className="text-sm text-destructive" role="alert">{error}</p>}</div>
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }>(({ className, invalid, ...props }, ref) => <input ref={ref} aria-invalid={invalid || undefined} className={cn('flex h-10 w-full rounded-lg border bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-50', invalid && 'border-destructive', className)} {...props} />)
Input.displayName = 'Input'

export function SectionHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div>{eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>}<h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>{description && <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>}</div>{action}</div>
}

export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description: string; action: ReactNode }) {
  return <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed bg-card px-6 text-center"><div className="mb-4 rounded-full bg-muted p-3 text-muted-foreground">{icon}</div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p><div className="mt-5">{action}</div></div>
}
