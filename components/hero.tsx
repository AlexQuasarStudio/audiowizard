import Image from 'next/image'
import { BadgeCheck, Sparkles, ArrowRight, Phone } from 'lucide-react'
import { Waveform } from '@/components/waveform'
import { Typewriter } from '@/components/typewriter'
import { PencilStrike } from '@/components/pencil-strike'
import { CurrentYear } from '@/components/current-year'

const STATS = [
  { value: '15+ лет', label: 'опыт работы' },
  { value: '99,9%', label: 'точность перевода' },
  { value: '3000+', label: 'часов расшифровано' },
  { value: '2000+', label: 'заказов выполнено' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0 opacity-40">
        <Image
          src="/hero-waveform.png"
          alt=""
          fill
          priority
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
      </div>
      {/* Futuristic scan-line sweep */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-scan absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-brand/25 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-ink-foreground/80">
            <Sparkles className="size-4 text-teal" />
            Промокод на скидку 10%: <span className="font-semibold text-teal">PROMO10</span>
          </div>

          <h1 className="mt-6 min-h-[3lh] text-balance font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            <Typewriter
              speed={42}
              startDelay={350}
              segments={[
                { text: 'Расшифровка аудиозаписей в\u00A0текст' },
                { text: ' от ', className: 'text-teal neon-text' },
                {
                  text: '20',
                  className: 'text-ink-foreground/45',
                  node: (
                    <PencilStrike className="text-ink-foreground/90">
                      <s className="text-ink-foreground/45 no-underline">20</s>
                    </PencilStrike>
                  ),
                },
                { text: '\u00A018\u00A0₽/мин', className: 'text-teal neon-text' },
              ]}
            />
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-foreground/70">
            Профессиональная стенограмма, которую выверяют редакторы. Любая тематика,
            точность 99,9%, готово от 1 дня. Бесплатно пришлём фрагмент работы.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#calculator"
              className="group animate-glow inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-base font-semibold text-brand-foreground transition-transform hover:-translate-y-0.5"
            >
              Узнать стоимость
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-ink-foreground transition-colors hover:bg-white/10"
            >
              <Phone className="size-4" />
              Перезвоните мне
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-foreground/70">
            <span className="inline-flex items-center gap-2">
              <BadgeCheck className="size-4 text-teal" /> Без предоплаты
            </span>
            <span className="inline-flex items-center gap-2">
              <BadgeCheck className="size-4 text-teal" /> Тестовый фрагмент бесплатно
            </span>
            <span className="inline-flex items-center gap-2">
              <BadgeCheck className="size-4 text-teal" /> Подпишем NDA
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="neon-ring rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between text-xs text-ink-foreground/60">
              <span>
                интервью_<CurrentYear initialYear={new Date().getFullYear()} />.mp3
              </span>
              <span>42:18</span>
            </div>
            <div className="my-5 h-16 text-teal">
              <Waveform bars={40} />
            </div>
            <div className="space-y-3 rounded-2xl bg-ink/60 p-4 text-sm leading-relaxed text-ink-foreground/85">
              <p>
                <span className="text-teal">[00:12] Спикер 1:</span> Добрый день,
                спасибо, что нашли время для встречи.
              </p>
              <p>
                <span className="text-brand-foreground/60">[00:19] Спикер 2:</span> Рад
                встрече. Давайте начнём с ключевых показателей квартала.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
              >
                <div className="font-display text-xl font-bold text-teal">{s.value}</div>
                <div className="text-xs text-ink-foreground/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
