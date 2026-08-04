import { Upload, MessageSquare, FileText, Mail, Clock, Lock, Calculator } from 'lucide-react'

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
    <section id="how" className="bg-secondary/50">
      <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">
            Несколько простых шагов
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">
            Быстро. Удобно. Безопасно.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.n} className="relative rounded-2xl border border-border bg-card p-6">
              <span className="font-display text-4xl font-bold text-brand/15">{step.n}</span>
              <span className="absolute right-6 top-6 flex size-10 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <step.icon className="size-5" />
              </span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <div
              key={h.title}
              className="flex gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal/15 text-teal">
                <h.icon className="size-5" />
              </span>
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
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5"
          >
            <Calculator className="size-4" />
            Открыть калькулятор
          </a>
        </div>
      </div>
    </section>
  )
}
