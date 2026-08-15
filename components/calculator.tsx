'use client'

import { useMemo, useState } from 'react'
import { Calculator as CalcIcon, Clock, Users, Percent, ArrowRight } from 'lucide-react'

const SERVICE_RATES = [
  { id: 'standard', label: 'Стенограмма (до 2 участников)', rate: 18 },
  { id: 'multi', label: 'Несколько участников', rate: 22 },
  { id: 'court', label: 'Судебное заседание', rate: 25 },
  { id: 'express', label: 'Экспресс-стенограмма', rate: 9 },
]

const URGENCY = [
  { id: 'standard', label: 'Стандартно (от 3 дней)', multiplier: 1 },
  { id: 'fast', label: 'Ускоренно (1–2 дня)', multiplier: 1.1 },
  { id: 'urgent', label: 'Срочно (в течение дня)', multiplier: 1.25 },
]

function formatRub(n: number) {
  return new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽'
}

export function CalculatorSection() {
  const [minutes, setMinutes] = useState(60)
  const [serviceId, setServiceId] = useState('standard')
  const [urgencyId, setUrgencyId] = useState('standard')
  const [promo, setPromo] = useState(false)

  const { rate, total, base, discount } = useMemo(() => {
    const service = SERVICE_RATES.find((s) => s.id === serviceId) ?? SERVICE_RATES[0]
    const urgency = URGENCY.find((u) => u.id === urgencyId) ?? URGENCY[0]
    const raw = minutes * service.rate * urgency.multiplier
    const withMin = Math.max(raw, 1000)
    const disc = promo ? withMin * 0.1 : 0
    return {
      rate: service.rate,
      base: withMin,
      discount: disc,
      total: withMin - disc,
    }
  }, [minutes, serviceId, urgencyId, promo])

  return (
    <section id="calculator" className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
      <div className="grid gap-10 rounded-3xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            Онлайн-расчёт
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">
            Калькулятор стоимости услуг
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Узнайте примерную стоимость и сроки в режиме онлайн. Итоговая цена и сроки
            расчётные — их подтвердит менеджер после ознакомления с заявкой.
          </p>

          <div className="mt-8 space-y-7">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="minutes" className="flex items-center gap-2 text-sm font-medium">
                  <Clock className="size-4 text-brand" />
                  Длительность записи
                </label>
                <span className="font-display text-lg font-bold text-brand">
                  {Math.floor(minutes / 60)} ч {minutes % 60} мин
                </span>
              </div>
              <input
                id="minutes"
                type="range"
                min={10}
                max={600}
                step={5}
                value={minutes}
                onChange={(e) => {
                  const next = Number(e.target.value)
                  if (Number.isFinite(next)) setMinutes(next)
                }}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-full bg-muted accent-brand"
              />
              <div className="mt-1.5 flex justify-between text-xs text-muted-foreground">
                <span>10 мин</span>
                <span>10 часов</span>
              </div>
            </div>

            <div>
              <span className="flex items-center gap-2 text-sm font-medium">
                <Users className="size-4 text-brand" />
                Тип услуги
              </span>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {SERVICE_RATES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setServiceId(s.id)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                      serviceId === s.id
                        ? 'border-brand bg-brand/5 font-semibold text-brand'
                        : 'border-border hover:border-brand/40'
                    }`}
                  >
                    <span className="block">{s.label}</span>
                    <span className="text-xs text-muted-foreground">{s.rate} ₽/мин</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="flex items-center gap-2 text-sm font-medium">
                <Percent className="size-4 text-brand" />
                Сроки выполнения
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {URGENCY.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setUrgencyId(u.id)}
                    className={`rounded-xl border px-4 py-2.5 text-sm transition-colors ${
                      urgencyId === u.id
                        ? 'border-brand bg-brand/5 font-semibold text-brand'
                        : 'border-border hover:border-brand/40'
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-brand/40 bg-brand/5 px-4 py-3">
              <input
                type="checkbox"
                checked={promo}
                onChange={(e) => setPromo(e.target.checked)}
                className="size-4 accent-brand"
              />
              <span className="text-sm">
                Применить промокод <span className="font-semibold text-brand">PROMO10</span> —
                скидка 10%
              </span>
            </label>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl bg-ink p-7 text-ink-foreground">
            <div className="flex items-center gap-2 text-sm text-ink-foreground/70">
              <CalcIcon className="size-4 text-teal" />
              Предварительный расчёт
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between text-ink-foreground/70">
                <span>Ставка</span>
                <span>{rate} ₽/мин</span>
              </div>
              <div className="flex justify-between text-ink-foreground/70">
                <span>Стоимость</span>
                <span>{formatRub(base)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-teal">
                  <span>Скидка PROMO10</span>
                  <span>−{formatRub(discount)}</span>
                </div>
              )}
            </div>

            <div className="my-6 h-px bg-white/10" />

            <div className="text-sm text-ink-foreground/60">Итоговая стоимость</div>
            <div className="mt-1 font-display text-4xl font-bold text-teal">
              {formatRub(total)}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-foreground/50">
              Стоимость менее 1000 ₽ округляется до 1000 ₽, далее тарификация поминутная.
              Значения расчётные.
            </p>

            <a
              href="#contact"
              className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5"
            >
              Оформить заказ
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
