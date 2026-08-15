import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Comparison } from '@/components/comparison'

function rowCells(label: string) {
  const row = screen.getByRole('cell', { name: label }).closest('tr')!
  return Array.from(row.querySelectorAll('td')).slice(1)
}

describe('Comparison', () => {
  it('renders the comparison columns', () => {
    render(<Comparison />)

    expect(screen.getByRole('columnheader', { name: 'Критерий' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'У нас' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Бюро и агентства' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Фрилансеры' })).toBeInTheDocument()
  })

  it('renders one row per criterion', () => {
    render(<Comparison />)

    expect(screen.getAllByRole('row')).toHaveLength(13)
  })

  it('renders textual cells as plain values', () => {
    render(<Comparison />)

    const cells = rowCells('Цена')
    expect(cells[0]).toHaveTextContent('От 18 ₽/мин')
    expect(cells[1]).toHaveTextContent('От 25 ₽/мин')
    expect(cells[2]).toHaveTextContent('От 15 ₽/мин')
  })

  it('renders boolean and partial cells as distinct icon badges', () => {
    render(<Comparison />)

    const cells = rowCells('Двойная вычитка')
    const badge = (i: number) => cells[i].firstElementChild as HTMLElement

    expect(badge(0).className).toContain('text-teal')
    expect(badge(1).className).toContain('text-muted-foreground')
    expect(badge(2).className).toContain('text-muted-foreground/50')
  })

  it('highlights the first data column', () => {
    render(<Comparison />)

    const cells = rowCells('Промокоды')
    expect(cells[0].className).toContain('bg-brand/5')
    expect(cells[1].className).not.toContain('bg-brand/5')
  })

  it('zebra-stripes odd rows', () => {
    render(<Comparison />)

    const priceRow = screen.getByRole('cell', { name: 'Цена' }).closest('tr')!
    const accuracyRow = screen
      .getByRole('cell', { name: 'Грамотность и точность' })
      .closest('tr')!

    expect(priceRow.className).toBe('')
    expect(accuracyRow.className).toContain('bg-secondary/40')
  })
})
