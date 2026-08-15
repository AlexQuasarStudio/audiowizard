import { Check, X, Minus } from 'lucide-react'

import { Section, SectionHeading } from '@/components/ui/section'
import { cn } from '@/lib/utils'

type Cell = boolean | 'partial' | string

const COLS = ['У нас', 'Бюро и агентства', 'Фрилансеры']

const ROWS: { label: string; values: [Cell, Cell, Cell] }[] = [
  { label: 'Цена', values: ['От 18 ₽/мин', 'От 25 ₽/мин', 'От 15 ₽/мин'] },
  { label: 'Грамотность и точность', values: [true, true, 'partial'] },
  { label: 'Соблюдение сроков', values: [true, true, 'partial'] },
  { label: 'Конфиденциальность', values: [true, true, false] },
  { label: 'Двойная вычитка', values: [true, 'partial', false] },
  { label: 'Тестовый фрагмент', values: ['Бесплатно', 'Не везде', false] },
  { label: 'Заверение для суда', values: ['От 1 299 ₽', 'От 2 000 ₽', false] },
  { label: 'Онлайн-калькулятор услуг', values: [true, 'partial', false] },
  { label: 'Свои сроки расшифровки', values: [true, false, false] },
  { label: 'Бесплатные доработки', values: [true, 'partial', 'partial'] },
  { label: 'Скидка на большие объёмы', values: [true, 'partial', false] },
  { label: 'Промокоды', values: [true, false, false] },
]

function CellView({ value, highlight }: { value: Cell; highlight?: boolean }) {
  if (typeof value === 'string' && value !== 'partial')
    return <span className="text-sm font-medium">{value}</span>

  const pill = 'mx-auto flex size-6 items-center justify-center rounded-full'

  if (value === false)
    return (
      <span className={cn(pill, 'bg-muted text-muted-foreground/50')}>
        <X className="size-4" />
      </span>
    )

  if (value === 'partial')
    return (
      <span className={cn(pill, 'bg-muted text-muted-foreground')}>
        <Minus className="size-4" />
      </span>
    )

  return (
    <span className={cn(pill, highlight ? 'bg-teal/20 text-teal' : 'bg-brand/10 text-brand')}>
      <Check className="size-4" strokeWidth={2.5} />
    </span>
  )
}

export function Comparison() {
  return (
    <Section id="compare">
      <SectionHeading eyebrow="Сравнение" title="Почему заказывают именно у нас" />

      <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-5 text-sm font-semibold text-muted-foreground">
                  Критерий
                </th>
                {COLS.map((c, i) => (
                  <th
                    key={c}
                    className={cn(
                      'px-6 py-5 text-center text-sm font-bold',
                      i === 0 ? 'bg-brand/5 text-brand' : 'text-muted-foreground',
                    )}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, ri) => (
                <tr key={row.label} className={ri % 2 === 1 ? 'bg-secondary/40' : undefined}>
                  <td className="px-6 py-4 text-sm font-medium">{row.label}</td>
                  {row.values.map((v, ci) => (
                    <td key={ci} className={cn('px-6 py-4 text-center', ci === 0 && 'bg-brand/5')}>
                      <CellView value={v} highlight={ci === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}
