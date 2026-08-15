import { cva, type VariantProps } from 'class-variance-authority'
import type { LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

const iconBadgeVariants = cva('flex shrink-0 items-center justify-center rounded-xl', {
  variants: {
    variant: {
      brand: 'bg-brand/10 text-brand',
      /** brand tint that inverts when the enclosing `group` is hovered */
      brandInteractive:
        'bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground',
      brandSolid: 'bg-brand text-brand-foreground',
      teal: 'bg-teal/15 text-teal',
      glass: 'bg-white/10 text-teal',
    },
    size: {
      sm: 'size-9',
      md: 'size-10',
      lg: 'size-11',
    },
  },
  defaultVariants: {
    variant: 'brand',
    size: 'lg',
  },
})

export function IconBadge({
  icon: Icon,
  variant,
  size,
  className,
  iconClassName,
}: VariantProps<typeof iconBadgeVariants> & {
  icon: LucideIcon
  className?: string
  iconClassName?: string
}) {
  return (
    <span className={cn(iconBadgeVariants({ variant, size }), className)}>
      <Icon className={cn('size-5', iconClassName)} />
    </span>
  )
}

export { iconBadgeVariants }
