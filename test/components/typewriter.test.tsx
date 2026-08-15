import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Typewriter } from '@/components/typewriter'

const SEGMENTS = [{ text: 'Hello ' }, { text: 'world', className: 'text-teal' }]
const FULL = 'Hello world'

function mockReducedMotion(matches: boolean) {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }) as unknown as MediaQueryList,
  )
}

/** The animated copy is the aria-hidden sibling of the screen-reader copy. */
function typedText() {
  return screen.getByText(FULL, { selector: '.sr-only' }).nextElementSibling?.textContent
}

function caret() {
  return document.querySelector('span[style*="height"]') as HTMLElement
}

describe('Typewriter', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    mockReducedMotion(false)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('always exposes the full text to screen readers', () => {
    render(<Typewriter segments={SEGMENTS} />)

    expect(screen.getByText(FULL, { selector: '.sr-only' })).toBeInTheDocument()
  })

  it('renders an invisible full-size copy to reserve layout space', () => {
    render(<Typewriter segments={SEGMENTS} />)

    const reserved = document.querySelector('.invisible')
    expect(reserved).toHaveTextContent(FULL)
    expect(reserved).toHaveAttribute('aria-hidden', 'true')
  })

  it('types nothing before the start delay elapses', () => {
    render(<Typewriter segments={SEGMENTS} speed={10} startDelay={500} />)

    act(() => void vi.advanceTimersByTime(400))
    expect(typedText()).toBe('')
  })

  it('reveals characters progressively once typing starts', () => {
    render(<Typewriter segments={SEGMENTS} speed={10} startDelay={0} />)

    act(() => void vi.advanceTimersByTime(50))
    const partial = typedText() ?? ''
    expect(partial.length).toBeGreaterThan(0)
    expect(partial.length).toBeLessThan(FULL.length)
    expect(FULL.startsWith(partial)).toBe(true)

    act(() => void vi.advanceTimersByTime(200))
    expect(typedText()).toBe(FULL)
  })

  it('spills the character budget into later segments in order', () => {
    render(<Typewriter segments={SEGMENTS} speed={10} startDelay={0} />)

    act(() => void vi.advanceTimersByTime(90))
    const typed = typedText() ?? ''
    expect(typed.startsWith('Hello ')).toBe(true)
    expect(typed.length).toBeGreaterThan('Hello '.length)
  })

  it('keeps the caret animated while typing and hides it when done', () => {
    render(<Typewriter segments={SEGMENTS} speed={10} startDelay={0} />)

    act(() => void vi.advanceTimersByTime(50))
    expect(caret().className).toContain('animate-caret')
    expect(caret().className).not.toContain('opacity-0')

    act(() => void vi.advanceTimersByTime(200))
    expect(caret().className).toContain('opacity-0')
    expect(caret().className).not.toContain('animate-caret')
  })

  it('shows the full text immediately when reduced motion is preferred', () => {
    mockReducedMotion(true)
    render(<Typewriter segments={SEGMENTS} speed={10} startDelay={1000} />)

    expect(typedText()).toBe(FULL)
    expect(caret().className).toContain('opacity-0')
  })

  it('merges custom classes onto the wrapper and the caret', () => {
    mockReducedMotion(true)
    render(
      <Typewriter segments={SEGMENTS} className="text-4xl" caretClassName="bg-teal" />,
    )

    expect(screen.getByText(FULL, { selector: '.sr-only' }).closest('.inline-grid')).toHaveClass(
      'text-4xl',
    )
    expect(caret().className).toContain('bg-teal')
  })

  it('cancels pending work on unmount', () => {
    const cancel = vi.spyOn(window, 'cancelAnimationFrame')
    const { unmount } = render(<Typewriter segments={SEGMENTS} speed={10} startDelay={0} />)

    act(() => void vi.advanceTimersByTime(30))
    unmount()

    expect(cancel).toHaveBeenCalled()
  })

  it('handles empty segments without typing anything', () => {
    render(<Typewriter segments={[{ text: '' }]} speed={10} startDelay={0} />)

    act(() => void vi.advanceTimersByTime(100))
    expect(caret().className).toContain('opacity-0')
  })
})
