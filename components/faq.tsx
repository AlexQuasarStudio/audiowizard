'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const FAQS = [
  {
    q: 'Кому нужна расшифровка аудиозаписей?',
    a: 'Журналистам, юристам и адвокатам, исследователям, продюсерам, бизнесу — всем, кому нужен точный текст интервью, вебинаров, судебных заседаний, совещаний и конференций.',
  },
  {
    q: 'Вы используете программы для перевода аудио в текст?',
    a: 'В стандартных тарифах текст готовят и вычитывают редакторы вручную. Автоматическую расшифровку мы предлагаем отдельно — в тарифах «Экспресс», где это уместно по качеству записи.',
  },
  {
    q: 'Как я могу отправить вам файл?',
    a: 'Пришлите ссылку на файл в облаке (Яндекс.Диск, Google Drive и т. п.) при оформлении заказа или напишите менеджеру — подскажем удобный способ передачи.',
  },
  {
    q: 'Что будет после отправки файла?',
    a: 'Менеджер ознакомится с записью, согласует с вами детали, оформление и сроки, после чего мы приступим к расшифровке.',
  },
  {
    q: 'В каком виде я получу готовую работу?',
    a: 'Готовую стенограмму отправим на вашу электронную почту в удобном формате (обычно .docx). По желанию проставим тайм-коды и разделим текст по участникам.',
  },
  {
    q: 'Как я могу быть уверен в качестве работы?',
    a: 'Мы бесплатно делаем тестовый фрагмент, проводим двойную вычитку и дорабатываем результат, пока он вас не удовлетворит. Не уложимся в срок — заказ за наш счёт.',
  },
  {
    q: 'У меня сроки поджимают! Как сделать срочный заказ?',
    a: 'Выберите срочный вариант в калькуляторе или сообщите менеджеру. За фиксированную надбавку выполним расшифровку в сжатые сроки.',
  },
  {
    q: 'Мы организация, можем работать по договору?',
    a: 'Да. Для юридических лиц заключаем договор, предоставляем счета и акты. Возможна постоплата после заключения договора.',
  },
  {
    q: 'Могу ли я подписать с вами договор о неразглашении (NDA)?',
    a: 'Конечно. Мы бережно относимся к конфиденциальности ваших данных и по запросу подписываем NDA.',
  },
  {
    q: 'На моей записи почти ничего не слышно. Можно что-то сделать?',
    a: 'Да, у нас есть услуга улучшения звука и очистки от шумов. Пришлите запись — оценим и предложим оптимальное решение.',
  },
]

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-secondary/50">
      <div className="mx-auto w-full max-w-4xl px-5 py-20 lg:px-8 lg:py-24">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand">FAQ</p>
          <h2 className="mt-3 text-balance text-3xl font-bold sm:text-4xl">
            Часто задаваемые вопросы
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => {
            const open = openIndex === i
            return (
              <div
                key={item.q}
                className={cn(
                  'overflow-hidden rounded-2xl border bg-card transition-colors',
                  open ? 'border-brand/40' : 'border-border',
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold">{item.q}</span>
                  <ChevronDown
                    className={cn(
                      'size-5 shrink-0 text-brand transition-transform',
                      open && 'rotate-180',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300 ease-in-out',
                    open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
