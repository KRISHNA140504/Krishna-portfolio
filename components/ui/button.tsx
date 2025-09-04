import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:opacity-50 disabled:pointer-events-none px-4 py-2',
  {
    variants: {
      variant: {
        default: 'bg-accent text-accent-contrast hover:opacity-90',
        secondary: 'bg-white/10 text-fg hover:bg-white/15',
        outline: 'border border-white/20 hover:bg-white/5',
        ghost: 'hover:bg-white/5',
        link: 'underline-offset-4 hover:underline',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, asChild, ...props }, ref) => {
    const Comp = asChild ? ('a' as any) : 'button'
    return <Comp className={cn(buttonVariants({ variant }), className)} ref={ref as any} {...(props as any)} />
  }
)
Button.displayName = 'Button'

