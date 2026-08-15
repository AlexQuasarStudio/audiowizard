import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Reveal } from '@/components/reveal'

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void

let callbacks: ObserverCallback[] = []
let observe: ReturnType<typeof vi.fn>
let unobserve: ReturnType<typeof vi.fn>
let disconnect: ReturnType<typeof vi.fn>
let lastOptions: IntersectionObserverInit | undefined

function intersect(target: Element, isIntersecting = true) {
  act(() => {
    callbacks.forEach((cb) => cb([{ isIntersecting, target } as IntersectionObserverEntry]))
  })
}

beforeEach(() => {
  callbacks = []
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
  lastOptions = undefined

  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: ObserverCallback, options?: IntersectionObserverInit) {
        callbacks.push(cb)
        lastOptions = options
      }
      observe = observe
      unobserve = unobserve
      disconnect = disconnect
    },
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Reveal', () => {
  it('renders children hidden until observed', () => {
    render(<Reveal>content</Reveal>)

    const el = screen.getByText('content')
    expect(el.className).toContain('reveal')
    expect(el.className).not.toContain('is-visible')
    expect(observe).toHaveBeenCalledWith(el)
  })

  it('observes with a threshold and bottom root margin', () => {
    render(<Reveal>content</Reveal>)

    expect(lastOptions).toEqual({ threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
  })

  it('becomes visible once the element intersects', () => {
    render(<Reveal>content</Reveal>)
    const el = screen.getByText('content')

    intersect(el)

    expect(el.className).toContain('is-visible')
    expect(unobserve).toHaveBeenCalledWith(el)
  })

  it('ignores non-intersecting entries', () => {
    render(<Reveal>content</Reveal>)
    const el = screen.getByText('content')

    intersect(el, false)

    expect(el.className).not.toContain('is-visible')
    expect(unobserve).not.toHaveBeenCalled()
  })

  it('applies the transition delay only after becoming visible', () => {
    render(<Reveal delay={200}>content</Reveal>)
    const el = screen.getByText('content')

    expect(el.style.transitionDelay).toBe('0ms')

    intersect(el)
    expect(el.style.transitionDelay).toBe('200ms')
  })

  it('merges extra classes and honours the "as" tag', () => {
    render(
      <Reveal as="section" className="mt-4">
        content
      </Reveal>,
    )

    const el = screen.getByText('content')
    expect(el.tagName).toBe('SECTION')
    expect(el.className).toContain('mt-4')
  })

  it('disconnects the observer on unmount', () => {
    const { unmount } = render(<Reveal>content</Reveal>)

    unmount()

    expect(disconnect).toHaveBeenCalled()
  })
})
