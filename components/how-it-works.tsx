import { Upload, MessageSquare, FileText, Mail, Clock, Lock, Calculator } from 'lucide-react'

import { ctaClass } from '@/components/ui/cta'
import { IconBadge } from '@/components/ui/icon-badge'
import { Section, SectionHeading } from '@/components/ui/section'
import { surfaceCard } from '@/components/ui/surface'
import { cn } from '@/lib/utils'

const STEPS = [
  {
    n: '01',
    icon: Upload,
    title: 'Отправка',
    text: 'Оформите заказ и приложите ссылку на файл. Принимаем аудио и видео любого формата.',
  },
  {
    n: '02',
    icon: MessageSquare,
    title: 'Подтверждение',
    text: 'Согласуйте детали заказа и оформление текста с вашим менеджером.',
  },
  {
    n: '03',
    icon: FileText,
    title: 'Расшифровка',
    text: 'Процесс займёт до нескольких дней в зависимости от объёмов записи.',
  },
  {
    n: '04',
    icon: Mail,
    title: 'Результат',
    text: 'Получите готовую стенограмму на вашу электронную почту.',
  },
]

const HIGHLIGHTS = [
  {
    icon: Clock,
    title: 'Свой срок расшифровки',
    text: 'В калькуляторе укажите, до какого времени нужен результат — стоимость подстроится автоматически.',
  },
  {
    icon: FileText,
    title: 'Удобное оформление',
    text: 'Бесплатно проставим тайм-коды, выделим неразборчивые фрагменты и разделим текст по участникам.',
  },
  {
    icon: Lock,
    title: 'Безопасность данных',
    text: 'Трепетно относимся к конфиденциальности. По вашему желанию подпишем NDA.',
  },
]

export function HowItWorks() {
  return (
    <Section id="how" muted>
      <SectionHeading
        eyebrow="Несколько простых шагов"
        title="Быстро. Удобно. Безопасно."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <div key={step.n} className={cn(surfaceCard(), 'relative')}>
            <span className="font-display text-4xl font-bold text-brand/15">{step.n}</span>
            <IconBadge icon={step.icon} size="md" className="absolute right-6 top-6" />
            <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <div key={h.title} className={cn(surfaceCard(), 'flex gap-4')}>
            <IconBadge icon={h.icon} variant="teal" />
            <div>
              <h3 className="text-base font-semibold">{h.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{h.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand/20 bg-brand/5 p-6">
        <p className="text-pretty text-base font-medium">
          Узнайте срок и стоимость расшифровки при помощи онлайн-калькулятора услуг.
        </p>
        <a href="#calculator" className={ctaClass({ size: 'md' })}>
          <Calculator className="size-4" />
          Открыть калькулятор
        </a>
      </div>
    </Section>
  )
}
