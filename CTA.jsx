import { BadgeCheck, FileCheck2, ShieldCheck, Wallet } from 'lucide-react'
import { Container, SectionHead } from './ui'

const advantages = [
  {
    icon: BadgeCheck,
    title: 'Строгий отбор мастеров',
    text: 'Только сертифицированные специалисты жилищно-коммунального хозяйства с проверенными допусками, опытом и реальными отзывами.',
  },
  {
    icon: FileCheck2,
    title: 'Электронные акты',
    text: 'Все закрывающие документы формируются автоматически в личном кабинете — без бумаги, очередей и потерянных квитанций.',
  },
  {
    icon: Wallet,
    title: 'Прозрачная смета',
    text: 'Фиксированная цена известна и согласована до начала работ. Никаких доплат «по факту» и скрытых позиций.',
  },
  {
    icon: ShieldCheck,
    title: 'Юридическая ответственность',
    text: 'Работаем по договору и даём гарантию 12 месяцев на каждую выполненную работу. За результат отвечает платформа.',
  },
]

export default function Advantages() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHead
          eyebrow="Преимущества"
          title="Почему нам доверяют ремонт"
          subtitle="Мы строим сервис, которому можно доверить и квартиру, и целое здание — на каждом этапе работает контроль качества."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {advantages.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="reveal group flex gap-5 rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:border-brand-100 hover:shadow-xl hover:shadow-brand-900/10 sm:p-8"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/25 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-7 w-7" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-brand-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
