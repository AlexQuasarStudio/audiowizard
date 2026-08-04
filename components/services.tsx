import { FileText, Users, Scale, Volume2, Zap, Sparkles, Mic, ArrowRight } from 'lucide-react'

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
    <section id="services" className="bg-secondary/50">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Услуги</p>
          <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">
            Выберите подходящий формат работы
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            От дословной стенограммы до профессиональной озвучки. Точную стоимость и сроки
            сообщит менеджер после ознакомления с заявкой.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className={`group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5 ${
                i === 0 ? 'lg:col-span-1' : ''
              }`}
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <s.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.text}
              </p>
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
      </div>
    </section>
  )
}
