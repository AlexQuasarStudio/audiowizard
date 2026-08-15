import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CalculatorSection } from '@/components/calculator'

const formatRub = (n: number) =>
  new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽'

function valueFor(label: string) {
  return screen.getByText(label).nextElementSibling?.textContent
}

function total() {
  return screen.getByText('Итоговая стоимость').nextElementSibling?.textContent?.trim()
}

const slider = () => screen.getByLabelText(/Длительность записи/)
const promoCheckbox = () => screen.getByRole('checkbox')

function setMinutes(minutes: number) {
  fireEvent.change(slider(), { target: { value: String(minutes) } })
}

describe('CalculatorSection', () => {
  it('renders the default estimate for 60 minutes of standard transcription', () => {
    render(<CalculatorSection />)

    expect(valueFor('Ставка')).toBe('18 ₽/мин')
    expect(valueFor('Стоимость')).toBe(formatRub(1080))
    expect(total()).toBe(formatRub(1080))
    expect(screen.queryByText('Скидка PROMO10')).not.toBeInTheDocument()
  })

  it('exposes the slider bounds and formats the duration as hours and minutes', () => {
    render(<CalculatorSection />)

    expect(slider()).toHaveAttribute('min', '10')
    expect(slider()).toHaveAttribute('max', '600')
    expect(screen.getByText('1 ч 0 мин')).toBeInTheDocument()

    setMinutes(95)
    expect(screen.getByText('1 ч 35 мин')).toBeInTheDocument()
    expect(total()).toBe(formatRub(95 * 18))
  })

  it('recalculates when another service is selected', () => {
    render(<CalculatorSection />)

    fireEvent.click(screen.getByRole('button', { name: /Судебное заседание/ }))

    expect(valueFor('Ставка')).toBe('25 ₽/мин')
    expect(total()).toBe(formatRub(60 * 25))
  })

  it('applies the urgency multiplier on top of the service rate', () => {
    render(<CalculatorSection />)

    fireEvent.click(screen.getByRole('button', { name: /Ускоренно/ }))
    expect(total()).toBe(formatRub(60 * 18 * 1.1))

    fireEvent.click(screen.getByRole('button', { name: /Срочно/ }))
    expect(total()).toBe(formatRub(60 * 18 * 1.25))

    fireEvent.click(screen.getByRole('button', { name: /Стандартно/ }))
    expect(total()).toBe(formatRub(60 * 18))
  })

  it('raises totals below the 1000 ₽ minimum', () => {
    render(<CalculatorSection />)

    fireEvent.click(screen.getByRole('button', { name: /Экспресс-стенограмма/ }))
    setMinutes(10)

    expect(valueFor('Ставка')).toBe('9 ₽/мин')
    expect(valueFor('Стоимость')).toBe(formatRub(1000))
    expect(total()).toBe(formatRub(1000))
  })

  it('applies the PROMO10 discount to the minimum-adjusted price', () => {
    render(<CalculatorSection />)
    setMinutes(10)

    fireEvent.click(promoCheckbox())

    expect(promoCheckbox()).toBeChecked()
    expect(screen.getByText('Скидка PROMO10')).toBeInTheDocument()
    expect(screen.getByText(`−${formatRub(100)}`)).toBeInTheDocument()
    expect(total()).toBe(formatRub(900))
  })

  it('combines urgency and the promo discount', () => {
    render(<CalculatorSection />)

    setMinutes(120)
    fireEvent.click(screen.getByRole('button', { name: /Несколько участников/ }))
    fireEvent.click(screen.getByRole('button', { name: /Срочно/ }))
    fireEvent.click(promoCheckbox())

    const base = 120 * 22 * 1.25
    expect(valueFor('Стоимость')).toBe(formatRub(base))
    expect(total()).toBe(formatRub(base * 0.9))
  })

  it('removes the discount row when the promo code is unchecked again', () => {
    render(<CalculatorSection />)

    fireEvent.click(promoCheckbox())
    expect(screen.getByText('Скидка PROMO10')).toBeInTheDocument()

    fireEvent.click(promoCheckbox())
    expect(screen.queryByText('Скидка PROMO10')).not.toBeInTheDocument()
    expect(total()).toBe(formatRub(1080))
  })

  it('marks the selected service and urgency options as active', () => {
    render(<CalculatorSection />)

    const court = screen.getByRole('button', { name: /Судебное заседание/ })
    expect(court.className).not.toContain('bg-brand/5')

    fireEvent.click(court)
    expect(court.className).toContain('border-brand bg-brand/5')
    expect(
      screen.getByRole('button', { name: /Стенограмма \(до 2 участников\)/ }).className,
    ).not.toContain('bg-brand/5')
  })

  it('links the order CTA to the contact section', () => {
    render(<CalculatorSection />)

    expect(screen.getByRole('link', { name: /Оформить заказ/ })).toHaveAttribute(
      'href',
      '#contact',
    )
  })
})
