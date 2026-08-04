import { cn } from '@/lib/utils'

const HEIGHTS = [
  30, 55, 40, 80, 65, 95, 50, 70, 35, 60, 85, 45, 75, 55, 90, 40, 65, 50, 80, 30,
  70, 45, 60, 88, 52, 74, 38, 62, 48, 82,
]

export function Waveform({
  className,
  bars = 30,
  animated = true,
}: {
  className?: string
  bars?: number
  animated?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={cn('flex h-full w-full items-center justify-between gap-[3px]', className)}
    >
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn(
            'flex-1 rounded-full bg-current',
            animated && 'animate-wave',
          )}
          style={{
            height: `${HEIGHTS[i % HEIGHTS.length]}%`,
            animationDelay: `${(i % 12) * 0.09}s`,
          }}
        />
      ))}
    </div>
  )
}
