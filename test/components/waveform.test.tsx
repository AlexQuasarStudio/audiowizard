import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Waveform } from '@/components/waveform'

function bars(container: HTMLElement) {
  return Array.from(container.querySelectorAll('span'))
}

describe('Waveform', () => {
  it('renders 30 bars by default and hides itself from assistive tech', () => {
    const { container } = render(<Waveform />)

    expect(bars(container)).toHaveLength(30)
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true')
  })

  it('honours a custom bar count', () => {
    const { container } = render(<Waveform bars={12} />)

    expect(bars(container)).toHaveLength(12)
  })

  it('gives every bar a height and a staggered animation delay', () => {
    const { container } = render(<Waveform bars={3} />)

    const [first, second, third] = bars(container)
    expect(first.style.height).toBe('30%')
    expect(second.style.height).toBe('55%')
    expect(third.style.height).toBe('40%')
    expect(first.style.animationDelay).toBe('0s')
    expect(second.style.animationDelay).toBe('0.18s')
  })

  it('cycles heights and delays when more bars than presets are requested', () => {
    const { container } = render(<Waveform bars={31} />)

    const rendered = bars(container)
    expect(rendered[30].style.height).toBe(rendered[0].style.height)
    expect(rendered[12].style.animationDelay).toBe(rendered[0].style.animationDelay)
  })

  it('animates bars by default and stops when animated is false', () => {
    const { container: animated } = render(<Waveform bars={2} />)
    expect(bars(animated)[0].className).toContain('animate-wave')

    const { container: still } = render(<Waveform bars={2} animated={false} />)
    expect(bars(still)[0].className).not.toContain('animate-wave')
  })

  it('merges an extra class onto the wrapper', () => {
    const { container } = render(<Waveform className="text-teal" bars={1} />)

    expect(container.firstElementChild).toHaveClass('text-teal')
  })
})
