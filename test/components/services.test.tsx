import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Services } from '@/components/services'

describe('Services', () => {
  it('renders the section anchor and heading', () => {
    const { container } = render(<Services />)

    expect(container.querySelector('section')).toHaveAttribute('id', 'services')
    expect(
      screen.getByRole('heading', { name: 'Выберите подходящий формат работы' }),
    ).toBeInTheDocument()
  })

  it('renders every service with its price', () => {
    render(<Services />)

    const titles = screen.getAllByRole('heading', { level: 3 })
    expect(titles).toHaveLength(7)
    expect(titles[0]).toHaveTextContent('Стенограмма аудиозаписи')

    expect(screen.getAllByText('от 18 ₽/мин')).toHaveLength(2)
    expect(screen.getByText('от 22 ₽/мин')).toBeInTheDocument()
    expect(screen.getByText('от 25 ₽/мин')).toBeInTheDocument()
    expect(screen.getByText('от 9 ₽/мин')).toBeInTheDocument()
    expect(screen.getAllByText('по запросу')).toHaveLength(2)
  })

  it('points every card CTA at the contact section', () => {
    render(<Services />)

    const links = screen.getAllByRole('link', { name: /Подробнее/ })
    expect(links).toHaveLength(7)
    links.forEach((link) => expect(link).toHaveAttribute('href', '#contact'))
  })
})
