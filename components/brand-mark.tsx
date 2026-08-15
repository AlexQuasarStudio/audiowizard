import { AudioLines } from 'lucide-react'

import { IconBadge } from '@/components/ui/icon-badge'
import { cn } from '@/lib/utils'

export function BrandMark({
  accent = 'brand',
  className,
}: {
  /** colour of the "Wizard" part of the wordmark */
  accent?: 'brand' | 'teal'
  className?: string
}) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <IconBadge icon={AudioLines} variant="brandSolid" size="sm" />
      <span className="font-display text-lg font-bold tracking-tight">
        Audio<span className={accent === 'teal' ? 'text-teal' : 'text-brand'}>Wizard</span>
      </span>
    </span>
  )
}
