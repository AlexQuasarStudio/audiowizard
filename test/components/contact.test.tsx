import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Contact } from '@/components/contact'

function fillRequiredFields() {
  fireEvent.change(screen.getByLabelText('Имя'), { target: { value: 'Иван' } })
  fireEvent.change(screen.getByLabelText(/Телефон/), { target: { value: '+79990000000' } })
  fireEvent.click(screen.getByRole('checkbox'))
}

const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Отправить заявку' }))

describe('Contact', () => {
  it('renders the request form with all fields', () => {
    render(<Contact />)

    expect(screen.getByLabelText('Имя')).toBeInTheDocument()
    expect(screen.getByLabelText(/Телефон/)).toBeRequired()
    expect(screen.getByLabelText('E-mail')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Тема')).toBeInTheDocument()
    expect(screen.getByLabelText('Сообщение')).toBeInTheDocument()
    expect(screen.getByRole('checkbox')).toBeRequired()
  })

  it('exposes phone and email contact links', () => {
    render(<Contact />)

    expect(screen.getByRole('link', { name: /8 800 555-35-35/ })).toHaveAttribute(
      'href',
      'tel:+78005553535',
    )
    expect(screen.getByRole('link', { name: /info@audiowizard.ru/ })).toHaveAttribute(
      'href',
      'mailto:info@audiowizard.ru',
    )
  })

  it('shows the success state after submitting', () => {
    render(<Contact />)
    fillRequiredFields()

    submit()

    expect(screen.getByText('Заявка отправлена!')).toBeInTheDocument()
    expect(
      screen.getByText(/Наш менеджер свяжется с вами в ближайшее время/),
    ).toBeInTheDocument()
  })

  it('replaces the form with the success message', () => {
    render(<Contact />)
    fillRequiredFields()

    submit()

    expect(screen.queryByLabelText('Имя')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Отправить заявку' })).not.toBeInTheDocument()
  })

  it('prevents the default form submission', () => {
    render(<Contact />)
    fillRequiredFields()

    const form = screen.getByRole('button', { name: 'Отправить заявку' }).closest('form')!
    const event = new Event('submit', { bubbles: true, cancelable: true })
    fireEvent(form, event)

    expect(event.defaultPrevented).toBe(true)
  })

  it('does not show the success state before submitting', () => {
    render(<Contact />)

    expect(screen.queryByText('Заявка отправлена!')).not.toBeInTheDocument()
  })
})
