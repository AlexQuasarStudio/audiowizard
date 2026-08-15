'use client'

import { useId } from 'react'
import { cn } from '@/lib/utils'

/**
 * Wraps content with a hand-drawn, graphite-textured strike-through.
 * The stroke is displaced by fractal noise so the line reads as pencil
 * rather than a straight `line-through` rule.
 */
export function PencilStrike({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const filterId = `pencil-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`

  return (
    <span className={cn('relative inline-block', className)}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 100 20"
        preserveAspectRatio="none"
        className="animate-pencil pointer-events-none absolute left-[-10%] top-[48%] h-[0.5em] w-[120%] -translate-y-1/2 overflow-visible"
      >
        <defs>
          <filter id={filterId} x="-20%" y="-150%" width="140%" height="400%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.6"
              numOctaves="3"
              seed="17"
              result="graphite"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="graphite"
              scale="2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <g
          filter={`url(#${filterId})`}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        >
          <path d="M1 12 C 26 7, 58 14, 99 8" pathLength={100} strokeWidth={5} opacity={1} />
          <path d="M2 9 C 30 14, 64 6, 98 11" pathLength={100} strokeWidth={3} opacity={0.7} />
        </g>
      </svg>
    </span>
  )
}
