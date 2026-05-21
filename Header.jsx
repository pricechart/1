import { CircleCheck, X } from 'lucide-react'
import { Container, SectionHead } from './ui'

const oldWay = [
  'Заявку рассматривают днями — без понятных сроков',
  'Нет контроля качества и единого ответственного',
  'Непрозрачные цены: итоговую сумму узнаёте по факту',
  'Бумажные акты, очереди и звонки в диспетчерскую',
]

const smartWay = [
  'Приезд мастера от 30 минут в удобное вам время',
  'Фиксированный прайс — смета согласована до начала работ',
  'Юридическая ответственность по договору',
  'Инспекция и приёмка работ главным инженером по чек-листу',
]

export default function Comparison() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHead
          eyebrow="Почему SmartDom"
          title="Стандартный ЖЭС или SmartDom"
          subtitle="Мы переосмыслили обслуживание зданий: вместо ожидания и неопределённости — скорость, прозрачность и ответственность."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Обычный ЖЭС */}
          <div className="reveal rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
            <span className="inline-flex rounded-full bg-slate-200 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Стандартный ЖЭС
            </span>
            <p className="mt-5 text-xl font-bold text-slate-700">
              Долго, непрозрачно и без контроля
            </p>
            <ul className="mt-6 space-y-4">
              {oldWay.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                    <X className="h-4 w-4" strokeWidth={2.6} />
                  </span>
                  <span className="text-slate-500">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* SmartDom */}
          <div className="reveal relative overflow-hidden rounded-3xl bg-brand-900 p-8 shadow-2xl shadow-brand-900/25 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl" />
            <span className="relative inline-flex rounded-full bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Платформа SmartDom
            </span>
            <p className="relative mt-5 text-xl font-bold text-white">
              Быстро, по фиксированной цене и с гарантией
            </p>
            <ul className="relative mt-6 space-y-4">
              {smartWay.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                  <span className="text-brand-100">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
