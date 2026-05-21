import { ClipboardCheck, Send, UserCheck } from 'lucide-react'
import { Container, SectionHead } from './ui'

const steps = [
  {
    icon: Send,
    title: 'Оставьте заявку с фото',
    text: 'На сайте или в приложении опишите проблему и прикрепите фото. Это займёт не больше двух минут.',
  },
  {
    icon: UserCheck,
    title: 'Алгоритм находит мастера',
    text: 'Платформа автоматически назначает ближайшего свободного работника с нужным допуском и опытом.',
  },
  {
    icon: ClipboardCheck,
    title: 'Работа и приёмка инженером',
    text: 'Мастер выполняет работу, а профильный инженер удалённо верифицирует качество по чек-листу. Оплата — после приёмки.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 bg-brand-50/50 py-20 sm:py-28">
      <Container>
        <SectionHead
          eyebrow="Как это работает"
          title="Три шага до решённой проблемы"
          subtitle="Никаких очередей и диспетчеров. Весь процесс — от заявки до закрывающих документов — проходит онлайн."
        />

        <div className="relative mt-16 grid gap-8 lg:grid-cols-3">
          {/* Соединительная линия */}
          <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent lg:block" />

          {steps.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="reveal relative"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="relative flex h-18 w-18 items-center justify-center rounded-2xl bg-white shadow-lg shadow-brand-900/10 ring-1 ring-slate-100">
                  <Icon className="h-7 w-7 text-brand-600" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white shadow-md">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-brand-900">
                  {title}
                </h3>
                <p className="mt-2 max-w-xs text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
