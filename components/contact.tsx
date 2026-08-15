'use client'

import { useState } from 'react'
import { Phone, Mail, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { ctaClass } from '@/components/ui/cta'
import { Field, TextArea, TextInput } from '@/components/ui/field'
import { IconBadge } from '@/components/ui/icon-badge'
import { Section } from '@/components/ui/section'
import { CONTACT } from '@/lib/site'
import { cn } from '@/lib/utils'

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon
  label: string
  value: string
  href?: string
}) {
  const Tag = href ? 'a' : 'div'
  return (
    <Tag href={href} className="flex items-center gap-4">
      <IconBadge icon={icon} variant="glass" />
      <span>
        <span className="block text-xs text-ink-foreground/60">{label}</span>
        <span className="font-semibold">{value}</span>
      </span>
    </Tag>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Section id="contact">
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
            <ContactRow
              icon={Phone}
              label="Телефон"
              value={CONTACT.phone}
              href={CONTACT.phoneHref}
            />
            <ContactRow
              icon={Mail}
              label="E-mail"
              value={CONTACT.email}
              href={CONTACT.emailHref}
            />
            <ContactRow icon={Clock} label="Режим работы" value={CONTACT.hours} />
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
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="name" label="Имя">
                  <TextInput id="name" name="name" required placeholder="Ваше имя" />
                </Field>
                <Field id="phone" label="Телефон" required>
                  <TextInput
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+7 (___) ___-__-__"
                  />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="email" label="E-mail">
                  <TextInput id="email" name="email" type="email" placeholder="you@example.com" />
                </Field>
                <Field id="topic" label="Тема">
                  <TextInput id="topic" name="topic" placeholder="Тема обращения" />
                </Field>
              </div>
              <Field id="message" label="Сообщение">
                <TextArea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Опишите задачу, объём и желаемые сроки"
                />
              </Field>

              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                <input type="checkbox" required className="mt-0.5 size-4 accent-brand" />
                <span>
                  Я согласен на обработку персональных данных и с условиями пользовательского
                  соглашения.
                </span>
              </label>

              <button type="submit" className={cn(ctaClass(), 'w-full px-6')}>
                Отправить заявку
              </button>
            </form>
          )}
        </div>
      </div>
    </Section>
  )
}
