import { FileText, Users, Scale, Volume2, Zap, Sparkles, Mic, ArrowRight } from 'lucide-react'

import { IconBadge } from '@/components/ui/icon-badge'
import { Section, SectionHeading } from '@/components/ui/section'
import { surfaceCard } from '@/components/ui/surface'
import { cn } from '@/lib/utils'

const SERVICES = [
  {
    icon: FileText,
    title: 'Стенограмма аудиозаписи',
    text: 'Дословная расшифровка аудиозаписи, до двух участников.',
    price: 'от 18 ₽/мин',
  },
  {
    icon: Users,
    title: 'Стенограмма с несколькими участниками',
    text: 'Транскрибация с тремя и более участниками: вебинары, конференции, круглые столы.',
    price: 'от 22 ₽/мин',
  },
  {
    icon: Scale,
    title: 'Стенограмма судебного заседания',
    text: 'Транскрибация записи судебного заседания с возможностью заверения.',
    price: 'от 25 ₽/мин',
  },
  {
    icon: Volume2,
    title: 'Улучшение звука и очистка от шумов',
    text: 'Повышаем качество записи и подавляем шум — на выходе улучшенный вариант.',
    price: 'по запросу',
  },
  {
    icon: Zap,
    title: 'Экспресс-стенограмма',
    text: 'Быстрая авторасшифровка, по запросу проставим тайм-коды. Для записей хорошего качества.',
    price: 'от 9 ₽/мин',
  },
  {
    icon: Sparkles,
    title: 'Экспресс-стенограмма+',
    text: 'Авторасшифровка с проверкой и вычиткой. Для записей хорошего качества.',
    price: 'от 18 ₽/мин',
  },
  {
    icon: Mic,
    title: 'Озвучка диктором на любом языке',
    text: 'Озвучка заготовленного текста диктором — на выходе аудио- или видеозапись.',
    price: 'по запросу',
  },
]

export function Services() {
  return (
    <Section id="services" muted>
      <SectionHeading
        eyebrow="Услуги"
        title="Выберите подходящий формат работы"
        lead="От дословной стенограммы до профессиональной озвучки. Точную стоимость и сроки сообщит менеджер после ознакомления с заявкой."
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <div key={s.title} className={cn(surfaceCard({ interactive: true }), 'flex flex-col')}>
            <IconBadge icon={s.icon} variant="brandInteractive" />
            <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
              <span className="font-display text-lg font-bold text-brand">{s.price}</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1 text-sm font-semibold text-foreground transition-colors hover:text-brand"
              >
                Подробнее
                <ArrowRight className="size-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
