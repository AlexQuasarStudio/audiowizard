import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Hero } from '@/components/hero'

vi.mock('next/image', () => ({
  default: ({ src, alt }: { src: string; alt: string }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} />
  ),
}))

describe('Hero', () => {
  it('renders the top anchor and headline text', () => {
    const { container } = render(<Hero />)

    expect(container.querySelector('section')).toHaveAttribute('id', 'top')
    expect(
      screen.getByRole('heading', { name: /Расшифровка аудиозаписей в\u00A0текст от 18\u00A0₽\/мин/ }),
    ).toBeInTheDocument()
  })

  it('renders the promo badge', () => {
    render(<Hero />)

    expect(screen.getByText('PROMO10')).toBeInTheDocument()
  })

  it('renders both call-to-action links', () => {
    render(<Hero />)

    expect(screen.getByRole('link', { name: /Узнать стоимость/ })).toHaveAttribute(
      'href',
      '#calculator',
    )
    expect(screen.getByRole('link', { name: /Перезвоните мне/ })).toHaveAttribute(
      'href',
      '#contact',
    )
  })

  it('renders the four stat tiles', () => {
    render(<Hero />)

    expect(screen.getByText('15+ лет')).toBeInTheDocument()
    expect(screen.getByText('99,9%')).toBeInTheDocument()
    expect(screen.getByText('3000+')).toBeInTheDocument()
    expect(screen.getByText('2000+')).toBeInTheDocument()
  })

  it('renders the decorative background image with an empty alt', () => {
    render(<Hero />)

    const image = document.querySelector('img')
    expect(image).toHaveAttribute('src', '/hero-waveform.png')
    expect(image).toHaveAttribute('alt', '')
  })
})
