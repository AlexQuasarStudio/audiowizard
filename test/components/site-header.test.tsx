import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SiteHeader } from '@/components/site-header'

const toggle = () => screen.getByRole('button', { name: 'Меню' })
const mobileNav = () => toggle().closest('header')!.lastElementChild as HTMLElement

describe('SiteHeader', () => {
  it('renders the nav links twice — desktop and mobile', () => {
    render(<SiteHeader />)

    expect(screen.getAllByRole('link', { name: 'Калькулятор' })).toHaveLength(2)
    expect(screen.getAllByRole('link', { name: 'Вопросы' })[0]).toHaveAttribute('href', '#faq')
  })

  it('renders the logo, phone and order CTA', () => {
    render(<SiteHeader />)

    expect(screen.getByRole('link', { name: /Audio\s*Wizard/ })).toHaveAttribute('href', '#top')
    expect(screen.getAllByRole('link', { name: /8 800 555-35-35/ })[0]).toHaveAttribute(
      'href',
      'tel:+78005553535',
    )
    expect(screen.getByRole('link', { name: 'Заказать' })).toHaveAttribute('href', '#contact')
  })

  it('keeps the mobile menu collapsed initially', () => {
    render(<SiteHeader />)

    expect(mobileNav().className).toContain('max-h-0')
    expect(mobileNav().className).not.toContain('max-h-96')
  })

  it('expands the mobile menu when the toggle is clicked', () => {
    render(<SiteHeader />)

    fireEvent.click(toggle())

    expect(mobileNav().className).toContain('max-h-96')
  })

  it('collapses the mobile menu on a second toggle click', () => {
    render(<SiteHeader />)

    fireEvent.click(toggle())
    fireEvent.click(toggle())

    expect(mobileNav().className).toContain('max-h-0')
  })

  it('closes the mobile menu after a nav link is followed', () => {
    render(<SiteHeader />)
    fireEvent.click(toggle())

    const mobileLink = mobileNav().querySelector('a[href="#services"]') as HTMLElement
    fireEvent.click(mobileLink)

    expect(mobileNav().className).toContain('max-h-0')
  })
})
