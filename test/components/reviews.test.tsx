import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Reviews } from '@/components/reviews'

describe('Reviews', () => {
  it('renders a card per review with author and role', () => {
    render(<Reviews />)

    expect(screen.getAllByRole('figure')).toHaveLength(6)
    expect(screen.getByText('Павел Кириллов')).toBeInTheDocument()
    expect(screen.getByText('Продюсер кино и телевидения')).toBeInTheDocument()
  })

  it('renders quotes as blockquotes', () => {
    render(<Reviews />)

    expect(screen.getAllByRole('blockquote')).toHaveLength(6)
    expect(screen.getByText(/Стенограмму судебного заседания на 50 страниц/)).toBeInTheDocument()
  })

  it('derives initials from the first two words of a name', () => {
    render(<Reviews />)

    expect(screen.getByText('ПК')).toBeInTheDocument()
    expect(screen.getByText('АК')).toBeInTheDocument()
    expect(screen.getByText('ЗГ')).toBeInTheDocument()
  })

  it('derives a single initial from a one-word name', () => {
    render(<Reviews />)

    expect(screen.getByText('Р')).toBeInTheDocument()
  })

  it('renders a five-star rating summary', () => {
    render(<Reviews />)

    const summary = screen.getByText('5.0 — на основе отзывов клиентов')
    expect(summary.parentElement?.querySelectorAll('svg')).toHaveLength(5)
  })
})
