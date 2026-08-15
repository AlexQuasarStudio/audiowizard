import { cva } from 'class-variance-authority'

/** Shared call-to-action styling for the anchor and submit buttons across sections. */
export const ctaClass = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold',
  {
    variants: {
      variant: {
        brand: 'bg-brand text-brand-foreground transition-transform hover:-translate-y-0.5',
        onDark:
          'border border-white/20 bg-white/5 text-ink-foreground transition-colors hover:bg-white/10',
      },
      size: {
        sm: 'px-4 py-2.5 text-sm',
        md: 'px-5 py-3 text-sm',
        lg: 'px-5 py-3.5 text-sm',
        xl: 'px-6 py-3.5 text-base',
      },
    },
    defaultVariants: {
      variant: 'brand',
      size: 'lg',
    },
  },
)
