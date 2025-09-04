import { cn } from '@/lib/utils'

export function Badge({ children, variant = 'default', className }: { children: React.ReactNode; variant?: 'default' | 'secondary'; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-md px-2 py-1 text-xs', variant === 'secondary' ? 'bg-white/10 text-fg' : 'bg-accent text-accent-contrast', className)}>
      {children}
    </span>
  )
}

