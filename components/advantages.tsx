import {
  Wallet,
  ShieldCheck,
  FileCheck,
  Percent,
  SpellCheck,
  Users,
  Zap,
  SlidersHorizontal,
} from 'lucide-react'

const ITEMS = [
  {
    icon: Wallet,
    title: 'Приятные цены',
    text: 'От 1000 ₽ за час стенограммы. Тестовая расшифровка бесплатна. Промокод на скидку 10%: PROMO10.',
  },
  {
    icon: ShieldCheck,
    title: 'Гарантии',
    text: 'Работаем над расшифровкой, пока результат вас не удовлетворит. Не выполним в срок — заказ за наш счёт.',
  },
  {
    icon: Percent,
    title: 'Без предоплаты',
    text: 'Оплатите часть до и остаток после. Возможна полная постоплата после заключения договора.',
  },
  {
    icon: SpellCheck,
    title: 'Без ошибок и опечаток',
    text: 'Двойная вычитка с точностью 99,9%. Вы не увидите лишней запятой в наших стенограммах.',
  },
  {
    icon: Users,
    title: 'Работают профессионалы',
    text: 'Опыт более 15 лет, 3000+ расшифрованных часов, квалифицированные редакторы.',
  },
  {
    icon: Zap,
    title: 'Фиксированная доплата за срочность',
    text: 'За надбавку 10% от стоимости выполним расшифровку в любые сроки.',
  },
  {
    icon: FileCheck,
    title: 'Полная отчётность',
    text: 'Электронные кассовые чеки, а юр. лицам — счета и акты. Ваши бухгалтеры останутся довольны.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Индивидуальный подход',
    text: 'Учтём любые ваши пожелания по оформлению текста при согласовании с менеджером.',
  },
]

export function Advantages() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">
          Почему это удобно
        </p>
        <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">
          Расшифровка аудиозаписей без компромиссов
        </h2>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <div
            key={item.title}
            className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/5"
          >
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
              <item.icon className="size-5" />
            </span>
            <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
