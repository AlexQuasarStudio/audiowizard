'use client'

import { useState } from 'react'
import { Phone, Mail, Clock, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react'
import type { ContactResponse } from '@/app/api/contact/route'

const inputClass =
  'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-brand focus:ring-4 focus:ring-brand/10'

const GENERIC_ERROR =
  'Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз или позвоните: 8 800 555-35-35.'

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p role="alert" className="mt-1.5 text-xs text-brand">
      {message}
    </p>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting) return

    const form = e.currentTarget
    const data = new FormData(form)
    setSubmitting(true)
    setError(null)
    setFieldErrors({})

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name') ?? '',
          phone: data.get('phone') ?? '',
          email: data.get('email') ?? '',
          topic: data.get('topic') ?? '',
          message: data.get('message') ?? '',
          consent: data.get('consent') === 'on',
        }),
      })

      let result: ContactResponse | null = null
      try {
        result = (await response.json()) as ContactResponse
      } catch (parseError) {
        console.error('[contact] unreadable response from /api/contact', parseError)
      }

      if (!response.ok || !result || !result.ok) {
        if (result && !result.ok) {
          setFieldErrors(result.fields ?? {})
          setError(result.message)
        } else {
          setError(GENERIC_ERROR)
        }
        return
      }

      form.reset()
      setSent(true)
    } catch (requestError) {
      console.error('[contact] request to /api/contact failed', requestError)
      setError(GENERIC_ERROR)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
      <div className="grid overflow-hidden rounded-3xl border border-border lg:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-ink p-8 text-ink-foreground sm:p-10">
          <h2 className="text-balance text-3xl font-bold sm:text-4xl">
            Остались вопросы? Свяжитесь с нами
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-ink-foreground/70">
            Оставьте заявку — ответим в ближайшее время, бесплатно подготовим тестовый
            фрагмент и рассчитаем стоимость вашего заказа.
          </p>

          <div className="mt-10 space-y-5">
            <a href="tel:+78005553535" className="flex items-center gap-4">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-teal">
                <Phone className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-ink-foreground/60">Телефон</span>
                <span className="font-semibold">8 800 555-35-35</span>
              </span>
            </a>
            <a href="mailto:info@audiowizard.ru" className="flex items-center gap-4">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-teal">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-ink-foreground/60">E-mail</span>
                <span className="font-semibold">info@audiowizard.ru</span>
              </span>
            </a>
            <div className="flex items-center gap-4">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-teal">
                <Clock className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-ink-foreground/60">Режим работы</span>
                <span className="font-semibold">Ежедневно, 9:00 — 21:00</span>
              </span>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-ink-foreground/80">
            <ShieldCheck className="size-4 text-teal" />
            Конфиденциальность гарантирована. Подпишем NDA.
          </div>
        </div>

        <div className="bg-card p-8 sm:p-10">
          {sent ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
              <span className="flex size-16 items-center justify-center rounded-full bg-teal/15 text-teal">
                <CheckCircle2 className="size-8" />
              </span>
              <h3 className="mt-5 text-xl font-bold">Заявка отправлена!</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Спасибо за обращение. Наш менеджер свяжется с вами в ближайшее время.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-brand/30 bg-brand/5 px-4 py-3 text-sm text-brand"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                    Имя
                  </label>
                  <input id="name" name="name" required className={inputClass} placeholder="Ваше имя" />
                  <FieldError message={fieldErrors.name} />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
                    Телефон <span className="text-brand">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className={inputClass}
                    placeholder="+7 (___) ___-__-__"
                    aria-invalid={Boolean(fieldErrors.phone)}
                  />
                  <FieldError message={fieldErrors.phone} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={inputClass}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                  />
                  <FieldError message={fieldErrors.email} />
                </div>
                <div>
                  <label htmlFor="topic" className="mb-1.5 block text-sm font-medium">
                    Тема
                  </label>
                  <input id="topic" name="topic" className={inputClass} placeholder="Тема обращения" />
                  <FieldError message={fieldErrors.topic} />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Сообщение
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={inputClass}
                  placeholder="Опишите задачу, объём и желаемые сроки"
                />
                <FieldError message={fieldErrors.message} />
              </div>

              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <input name="consent" type="checkbox" required className="mt-0.5 size-4 accent-brand" />
                <span>
                  Я согласен на обработку персональных данных и с условиями пользовательского
                  соглашения.
                </span>
              </label>
              <FieldError message={fieldErrors.consent} />

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'Отправляем…' : 'Отправить заявку'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
