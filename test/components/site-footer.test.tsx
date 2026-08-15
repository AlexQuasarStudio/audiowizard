import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SiteFooter } from '@/components/site-footer'

describe('SiteFooter', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2031-03-04T00:00:00Z'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders the current year in the copyright line', () => {
    render(<SiteFooter />)

    expect(screen.getByText(/© 2031 AudioWizard/)).toBeInTheDocument()
  })

  it('renders contact links', () => {
    render(<SiteFooter />)

    expect(screen.getByRole('link', { name: /8 800 555-35-35/ })).toHaveAttribute(
      'href',
      'tel:+78005553535',
    )
    expect(screen.getByRole('link', { name: /info@audiowizard.ru/ })).toHaveAttribute(
      'href',
      'mailto:info@audiowizard.ru',
    )
  })

  it('renders both link columns', () => {
    render(<SiteFooter />)

    expect(screen.getByRole('heading', { name: 'Услуги' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Компания' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(10)
    expect(screen.getByRole('link', { name: 'Судебное заседание' })).toHaveAttribute(
      'href',
      '#services',
    )
  })

  it('renders the legal links', () => {
    render(<SiteFooter />)

    expect(
      screen.getByRole('link', { name: 'Политика конфиденциальности' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Пользовательское соглашение' })).toBeInTheDocument()
  })
})
