import { cn } from '@/lib/utils'

export function Section({ title, subtitle, className, children }: {
  title?: string
  subtitle?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section className={cn('container py-12 sm:py-16', className)}>
      {title && (
        <header className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
        </header>
      )}
      {children}
    </section>
  )
}

