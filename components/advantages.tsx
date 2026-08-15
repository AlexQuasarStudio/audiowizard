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

import { IconBadge } from '@/components/ui/icon-badge'
import { Section, SectionHeading } from '@/components/ui/section'
import { surfaceCard } from '@/components/ui/surface'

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
    <Section>
      <SectionHeading
        eyebrow="Почему это удобно"
        title="Расшифровка аудиозаписей без компромиссов"
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <div key={item.title} className={surfaceCard({ interactive: true })}>
            <IconBadge icon={item.icon} variant="brandInteractive" />
            <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
