import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { HowItWorks } from '@/components/how-it-works'

describe('HowItWorks', () => {
  it('renders the section anchor and heading', () => {
    const { container } = render(<HowItWorks />)

    expect(container.querySelector('section')).toHaveAttribute('id', 'how')
    expect(screen.getByRole('heading', { name: 'Быстро. Удобно. Безопасно.' })).toBeInTheDocument()
  })

  it('renders the four numbered steps in order', () => {
    render(<HowItWorks />)

    ;['01', '02', '03', '04'].forEach((n) =>
      expect(screen.getByText(n)).toBeInTheDocument(),
    )
    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles.slice(0, 4)).toEqual([
      'Отправка',
      'Подтверждение',
      'Расшифровка',
      'Результат',
    ])
  })

  it('renders the three highlight cards', () => {
    render(<HowItWorks />)

    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titles.slice(4)).toEqual([
      'Свой срок расшифровки',
      'Удобное оформление',
      'Безопасность данных',
    ])
  })

  it('links the closing CTA to the calculator', () => {
    render(<HowItWorks />)

    expect(screen.getByRole('link', { name: /Открыть калькулятор/ })).toHaveAttribute(
      'href',
      '#calculator',
    )
  })
})
