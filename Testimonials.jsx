import { Check } from 'lucide-react'
import { Container, SectionHead } from './ui'

const plans = [
  {
    name: 'Разовый вызов',
    for: 'Для частных клиентов',
    price: 'от 39',
    unit: 'руб. / выезд',
    featured: false,
    features: [
      'Выезд мастера в течение 30–60 минут',
      'Фиксированная смета до начала работ',
      'Гарантия 12 месяцев на работы',
      'Электронный акт в личном кабинете',
    ],
    cta: 'Вызвать мастера',
  },
  {
    name: 'Дом под опекой',
    for: 'Для квартир и частных домов',
    price: '25',
    unit: 'руб. / месяц',
    featured: true,
    features: [
      'Безлимит заявок по графику',
      'Приоритетный выезд мастера',
      'Плановые осмотры инженером',
      'Личный кабинет дома и история работ',
    ],
    cta: 'Подключить подписку',
  },
  {
    name: 'B2B-обслуживание',
    for: 'Для коммерческих объектов',
    price: 'Индивид.',
    unit: 'по объёму объекта',
    featured: false,
    features: [
      'SLA-договор и закреплённая бригада',
      'ТО всех инженерных систем',
      'Сводная отчётность по объектам',
      'Персональный менеджер',
    ],
    cta: 'Запросить расчёт',
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-brand-50/50 py-20 sm:py-28">
      <Container>
        <SectionHead
          eyebrow="Тарифы"
          title="Понятные цены без сюрпризов"
          subtitle="Выберите формат под свою задачу — от разового вызова мастера до полного обслуживания недвижимости."
        />

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal flex flex-col rounded-3xl p-8 transition duration-300 ${
                plan.featured
                  ? 'relative bg-brand-900 shadow-2xl shadow-brand-900/30 lg:-mt-4 lg:pb-12'
                  : 'border border-slate-100 bg-white shadow-sm hover:shadow-xl hover:shadow-brand-900/10'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                  Популярный
                </span>
              )}

              <h3
                className={`text-lg font-bold ${
                  plan.featured ? 'text-white' : 'text-brand-900'
                }`}
              >
                {plan.name}
              </h3>
              <p
                className={`mt-1 text-sm ${
                  plan.featured ? 'text-brand-100' : 'text-slate-400'
                }`}
              >
                {plan.for}
              </p>

              <div className="mt-6 flex items-baseline gap-2">
                <span
                  className={`text-4xl font-extrabold tracking-tight ${
                    plan.featured ? 'text-white' : 'text-brand-900'
                  }`}
                >
                  {plan.price}
                </span>
                <span
                  className={`text-sm font-medium ${
                    plan.featured ? 'text-brand-100' : 'text-slate-400'
                  }`}
                >
                  {plan.unit}
                </span>
              </div>

              <div
                className={`mt-6 h-px ${
                  plan.featured ? 'bg-white/10' : 'bg-slate-100'
                }`}
              />

              <ul className="mt-6 flex-1 space-y-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        plan.featured
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-emerald-50 text-emerald-600'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span
                      className={`text-sm ${
                        plan.featured ? 'text-brand-100' : 'text-slate-600'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-8 rounded-xl px-6 py-3.5 text-center text-sm font-semibold transition ${
                  plan.featured
                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-600'
                    : 'bg-brand-600 text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="reveal mt-8 text-center text-sm text-slate-400">
          Стоимость работ рассчитывается по фиксированному прайсу и
          согласовывается до начала. Цены указаны ориентировочно.
        </p>
      </Container>
    </section>
  )
}
