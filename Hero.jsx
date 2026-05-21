import { useState } from 'react'
import { CircleCheck, Clock, ShieldCheck, Wallet } from 'lucide-react'
import { Container, Eyebrow } from './ui'

const perks = [
  { icon: Clock, text: 'Приезд мастера от 30 минут' },
  { icon: Wallet, text: 'Оплата только после приёмки работ' },
  { icon: ShieldCheck, text: 'Гарантия 12 месяцев по договору' },
]

const services = [
  'Сантехнические работы',
  'Электромонтаж',
  'Мелкий бытовой ремонт',
  'B2B: обслуживание объекта',
]

export default function CTA() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section
      id="cta"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-br from-brand-800 to-brand-950 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        {/* Текст */}
        <div className="reveal">
          <Eyebrow light>Оставить заявку</Eyebrow>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Опишите проблему — остальное сделаем мы
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-100">
            Заполните короткую форму, и платформа назначит ближайшего
            квалифицированного мастера. Перезвоним в течение 15 минут.
          </p>

          <ul className="mt-8 space-y-3.5">
            {perks.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-emerald-400">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-brand-100">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Форма */}
        <div className="reveal" style={{ transitionDelay: '120ms' }}>
          <div className="rounded-3xl bg-white p-7 shadow-2xl shadow-brand-950/40 sm:p-9">
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                  <CircleCheck className="h-9 w-9" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-900">
                  Заявка отправлена!
                </h3>
                <p className="mt-2 text-slate-500">
                  Наш специалист свяжется с вами в течение 15 минут и подтвердит
                  время выезда мастера.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  Отправить ещё одну заявку
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-brand-900">
                  Вызвать мастера
                </h3>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Ваше имя
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Как к вам обращаться"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-900 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+375 (__) ___-__-__"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-900 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-600">
                    Тип услуги
                  </label>
                  <select
                    defaultValue=""
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-brand-900 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
                  >
                    <option value="" disabled>
                      Выберите услугу
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700"
                >
                  Отправить заявку
                </button>

                <p className="text-center text-xs text-slate-400">
                  Нажимая кнопку, вы соглашаетесь с политикой обработки
                  персональных данных.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
