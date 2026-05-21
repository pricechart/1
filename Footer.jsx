import { ArrowRight, Building2, CircleCheck } from 'lucide-react'
import { Container, Eyebrow } from './ui'

const features = [
  'Закреплённая бригада и SLA-договор с фиксированным временем реакции',
  'Плановое ТО инженерных систем: вентиляция, отопление, электрика',
  'Единый личный кабинет для всех объектов и подразделений',
  'Консолидированная отчётность и электронный документооборот',
]

const metrics = [
  { value: '1 час', label: 'Время реакции по SLA' },
  { value: '350+', label: 'Объектов на платформе' },
  { value: '−60%', label: 'Простой инженерных систем' },
]

export default function B2B() {
  return (
    <section
      id="b2b"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-brand-900 to-brand-950 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        {/* Текст */}
        <div className="reveal">
          <Eyebrow light>Коммерческим клиентам</Eyebrow>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Эксплуатация коммерческой недвижимости под ключ
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-100">
            Комплексное техническое обслуживание бизнес-центров, торговых и
            складских помещений. Прозрачные сметы, контроль качества и единая
            отчётность по всем объектам.
          </p>

          <ul className="mt-7 space-y-3.5">
            {features.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <span className="text-brand-100">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="#cta"
            className="group mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-emerald-500/25 transition hover:bg-emerald-600"
          >
            Обсудить обслуживание объекта
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        {/* Карточка */}
        <div className="reveal" style={{ transitionDelay: '120ms' }}>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Building2 className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  SmartDom Business
                </p>
                <p className="text-xs text-brand-100">
                  Платформа для управляющих компаний
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-4">
              {metrics.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-2xl bg-white/5 px-5 py-4"
                >
                  <span className="text-sm text-brand-100">{label}</span>
                  <span className="text-2xl font-extrabold text-white">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-brand-100">
              Индивидуальные условия для сетей и портфелей недвижимости
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
