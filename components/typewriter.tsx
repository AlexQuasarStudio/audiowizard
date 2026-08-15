'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export type TypeSegment = {
  text: string
  className?: string
}

export function Typewriter({
  segments,
  speed = 45,
  startDelay = 250,
  className,
  caretClassName,
}: {
  segments: TypeSegment[]
  /** ms per character */
  speed?: number
  /** ms before typing begins */
  startDelay?: number
  className?: string
  caretClassName?: string
}) {
  const total = segments.reduce((n, s) => n + s.text.length, 0)
  const [count, setCount] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    // Any animation capability gap must degrade to the full text instead of an
    // empty headline.
    if (typeof window.requestAnimationFrame !== 'function') {
      setCount(total)
      return
    }

    let prefersReducedMotion = false
    try {
      prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch (error) {
      console.error('[typewriter] matchMedia unavailable, assuming reduced motion', error)
      prefersReducedMotion = true
    }

    if (prefersReducedMotion) {
      setReduced(true)
      setCount(total)
      return
    }

    let raf = 0
    let timer: ReturnType<typeof setTimeout>
    const start = () => {
      const startTime = performance.now()
      const tick = (now: number) => {
        const typed = Math.min(total, Math.floor((now - startTime) / speed))
        setCount(typed)
        if (typed < total) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    timer = setTimeout(start, startDelay)

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [total, speed, startDelay])

  const done = count >= total

  // Distribute the typed character budget across segments in order.
  let remaining = count
  const rendered = segments.map((seg) => {
    const shown = Math.max(0, Math.min(seg.text.length, remaining))
    remaining -= seg.text.length
    return { ...seg, shown }
  })

  return (
    <span className={cn('relative inline-grid', className)}>
      {/* Invisible full copy reserves final size — prevents layout shift */}
      <span aria-hidden="true" className="col-start-1 row-start-1 invisible">
        {segments.map((seg, i) => (
          <span key={i} className={seg.className}>
            {seg.text}
          </span>
        ))}
      </span>

      {/* Visible typed copy */}
      <span className="col-start-1 row-start-1">
        <span className="sr-only">{segments.map((s) => s.text).join('')}</span>
        <span aria-hidden="true">
          {rendered.map((seg, i) => (
            <span key={i} className={seg.className}>
              {seg.text.slice(0, seg.shown)}
            </span>
          ))}
          <span
            className={cn(
              'ml-0.5 inline-block w-[3px] -translate-y-[2px] self-stretch bg-current align-middle',
              !reduced && !done && 'animate-caret',
              (reduced || done) && 'opacity-0',
              caretClassName,
            )}
            style={{ height: '0.9em' }}
          />
        </span>
      </span>
    </span>
  )
}
