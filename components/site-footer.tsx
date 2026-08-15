import { AudioLines, Phone, Mail } from 'lucide-react'
import { CurrentYear } from '@/components/current-year'

const COLUMNS = [
  {
    title: 'Услуги',
    links: [
      'Стенограмма аудиозаписи',
      'Несколько участников',
      'Судебное заседание',
      'Экспресс-стенограмма',
      'Озвучка диктором',
    ],
  },
  {
    title: 'Компания',
    links: ['О нас', 'Гарантии', 'Отзывы', 'Образцы оформления', 'Контакты'],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                <AudioLines className="size-5" />
              </span>
              <span className="font-display text-lg font-bold">
                Audio<span className="text-teal">wizard</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-foreground/60">
              Профессиональная расшифровка аудиозаписей в текст с точностью 99,9%.
              Стенограммы, судебные заседания и озвучка дикторами — от 18 ₽/мин.
            </p>
            <div className="mt-6 space-y-2 text-sm">
              <a href="tel:+78005553535" className="flex items-center gap-2 hover:text-teal">
                <Phone className="size-4 text-teal" /> 8 800 555-35-35
              </a>
              <a href="mailto:info@audiowizard.ru" className="flex items-center gap-2 hover:text-teal">
                <Mail className="size-4 text-teal" /> info@audiowizard.ru
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-ink-foreground">{col.title}</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-foreground/60">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#services" className="transition-colors hover:text-teal">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ink-foreground/50 sm:flex-row sm:items-center">
          <p>
            © <CurrentYear initialYear={new Date().getFullYear()} /> Audiowizard. ИП Дьяченко А. М.
            Все права защищены.
          </p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-teal">
              Политика конфиденциальности
            </a>
            <a href="#" className="hover:text-teal">
              Пользовательское соглашение
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
