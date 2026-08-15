import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Advantages } from '@/components/advantages'

describe('Advantages', () => {
  it('renders the section heading', () => {
    render(<Advantages />)

    expect(
      screen.getByRole('heading', { name: 'Расшифровка аудиозаписей без компромиссов' }),
    ).toBeInTheDocument()
  })

  it('renders all eight advantage cards with an icon each', () => {
    const { container } = render(<Advantages />)

    const titles = screen.getAllByRole('heading', { level: 3 })
    expect(titles).toHaveLength(8)
    expect(titles.map((t) => t.textContent)).toContain('Гарантии')
    expect(container.querySelectorAll('svg')).toHaveLength(8)
  })

  it('renders the promo code in the pricing card', () => {
    render(<Advantages />)

    expect(screen.getByText(/PROMO10/)).toBeInTheDocument()
  })
})
