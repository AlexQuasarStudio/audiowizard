import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Faq } from '@/components/faq'

const FIRST = 'Кому нужна расшифровка аудиозаписей?'
const SECOND = 'Вы используете программы для перевода аудио в текст?'

const question = (name: string) => screen.getByRole('button', { name })

describe('Faq', () => {
  it('renders every question as an accordion trigger', () => {
    render(<Faq />)

    expect(screen.getAllByRole('button')).toHaveLength(10)
    expect(question(FIRST)).toBeInTheDocument()
  })

  it('opens the first item by default', () => {
    render(<Faq />)

    expect(question(FIRST)).toHaveAttribute('aria-expanded', 'true')
    expect(question(SECOND)).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the open item when its trigger is clicked again', () => {
    render(<Faq />)

    fireEvent.click(question(FIRST))
    expect(question(FIRST)).toHaveAttribute('aria-expanded', 'false')
  })

  it('keeps only one item open at a time', () => {
    render(<Faq />)

    fireEvent.click(question(SECOND))

    expect(question(SECOND)).toHaveAttribute('aria-expanded', 'true')
    expect(question(FIRST)).toHaveAttribute('aria-expanded', 'false')
  })

  it('highlights the open item and rotates its chevron', () => {
    render(<Faq />)

    const openCard = question(FIRST).parentElement as HTMLElement
    expect(openCard.className).toContain('border-brand/40')
    expect(question(FIRST).querySelector('svg')?.getAttribute('class')).toContain('rotate-180')

    const closedCard = question(SECOND).parentElement as HTMLElement
    expect(closedCard.className).toContain('border-border')
    expect(question(SECOND).querySelector('svg')?.getAttribute('class')).not.toContain(
      'rotate-180',
    )
  })

  it('expands the answer row of the open item only', () => {
    render(<Faq />)

    const rows = (name: string) => question(name).nextElementSibling as HTMLElement
    expect(rows(FIRST).className).toContain('grid-rows-[1fr]')
    expect(rows(SECOND).className).toContain('grid-rows-[0fr]')
  })

  it('renders answers in the document even while collapsed', () => {
    render(<Faq />)

    expect(screen.getByText(/Журналистам, юристам и адвокатам/)).toBeInTheDocument()
    expect(screen.getByText(/редакторы вручную/)).toBeInTheDocument()
  })
})
