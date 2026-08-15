import { Quote, Star } from 'lucide-react'

const REVIEWS = [
  {
    name: 'Павел Кириллов',
    role: 'Продюсер кино и телевидения',
    text: 'Благодарим за работу по формированию монтажных листов для многосерийного фильма «Чёрные бушлаты» для Первого канала и его киноверсии. Всё сделано качественно и в короткий срок!',
  },
  {
    name: 'Александр Князьков',
    role: 'Адвокат АП ЯО',
    text: 'Спасибо за оперативную работу! Стенограмму судебного заседания на 50 страниц сделали меньше, чем за неделю. Всё на высшем уровне!',
  },
  {
    name: 'Ринат',
    role: 'Частное лицо',
    text: 'Команде Audiowizard огромное спасибо за проделанную в короткие сроки работу. Процветания вашей команде — вы выполняете хорошую и нужную работу.',
  },
  {
    name: 'Зоя Григорян',
    role: 'Заказчик',
    text: 'Спасибо за качественно выполненный заказ. Всё время общения было продуктивным и приятным одновременно. Вы большие молодцы!',
  },
  {
    name: 'Ирина Волкова',
    role: 'Предприниматель',
    text: 'Выполнили всё быстро и чётко. Буду обращаться ещё!',
  },
  {
    name: 'Андрей Гусынин',
    role: 'Юриспруденция, частная практика',
    text: 'Быстро, качественно, профессионально. Рекомендую.',
  },
]

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
}

export function Reviews() {
  return (
    <section id="reviews" className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">Отзывы</p>
          <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">
            Нам доверяют кино, суды и бизнес
          </h2>
        </div>
        <div className="flex items-center gap-1 text-brand">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-current" />
          ))}
          <span className="ml-2 text-sm font-medium text-muted-foreground">
            5.0 — на основе отзывов клиентов
          </span>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((r) => (
          <figure
            key={r.name}
            className="flex flex-col rounded-2xl border border-border bg-card p-6"
          >
            <Quote className="size-7 text-brand/25" />
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
              {r.text}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand/10 font-display text-sm font-bold text-brand">
                {initials(r.name)}
              </span>
              <div>
                <div className="text-sm font-semibold">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
