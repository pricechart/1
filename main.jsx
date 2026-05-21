import { Quote, Star } from 'lucide-react'
import { Container, SectionHead } from './ui'

const reviews = [
  {
    text: 'Прорвало трубу поздно вечером — мастер приехал через 25 минут. Всё починили, электронный акт пришёл на почту сразу.',
    name: 'Ирина М.',
    role: 'ЖК «Минск Мир»',
    initials: 'ИМ',
    color: 'bg-brand-600',
  },
  {
    text: 'Заказывали сборку щитка в офис. Инженер удалённо проверил работу по чек-листу, оплату внесли только после приёмки.',
    name: 'Дмитрий К.',
    role: 'Руководитель отдела',
    initials: 'ДК',
    color: 'bg-emerald-600',
  },
  {
    text: 'Ведём 6 коммерческих объектов через SmartDom. Прозрачные сметы и электронные акты заметно упростили отчётность.',
    name: 'Сергей В.',
    role: 'Управляющий недвижимостью',
    initials: 'СВ',
    color: 'bg-violet-600',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHead
          eyebrow="Отзывы"
          title="Что говорят наши клиенты"
          subtitle="Истории жильцов и управляющих компаний, которые перешли на умную эксплуатацию зданий."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <figure
              key={review.name}
              className="reveal flex flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="flex items-center justify-between">
                <Quote className="h-8 w-8 text-brand-200" />
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>

              <blockquote className="mt-4 flex-1 text-slate-600">
                «{review.text}»
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white ${review.color}`}
                >
                  {review.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-brand-900">
                    {review.name}
                  </p>
                  <p className="text-xs text-slate-400">{review.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
