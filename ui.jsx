import { ArrowRight, Building2, Droplets, Hammer, Zap } from 'lucide-react'
import { Container, SectionHead } from './ui'

const services = [
  {
    icon: Droplets,
    title: 'Сантехнические работы',
    text: 'Устранение протечек, замена смесителей и узлов, монтаж и подключение сантехники.',
    accent: 'text-brand-600 bg-brand-50',
  },
  {
    icon: Zap,
    title: 'Электромонтаж',
    text: 'От розеток и светильников до диагностики, сборки и ремонта электрощитов.',
    accent: 'text-amber-600 bg-amber-50',
  },
  {
    icon: Hammer,
    title: 'Мелкий бытовой ремонт',
    text: 'Навеска полок и техники, ремонт мебели и дверей, плитка и отделочные работы.',
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    icon: Building2,
    title: 'B2B: техобслуживание',
    text: 'Комплексное обслуживание коммерческой недвижимости и инженерных систем.',
    accent: 'text-violet-600 bg-violet-50',
  },
]

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHead
          eyebrow="Наши услуги"
          title="Закрываем любые задачи по зданию"
          subtitle="Один сервис для дома, квартиры и коммерческого объекта — с сертифицированными мастерами и единым стандартом качества."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text, accent }, i) => (
            <div
              key={title}
              className="reveal group flex flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-100 hover:shadow-xl hover:shadow-brand-900/10"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span
                className={`flex h-13 w-13 items-center justify-center rounded-xl ${accent} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-brand-900">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
                {text}
              </p>
              <a
                href="#cta"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors group-hover:text-brand-700"
              >
                Оставить заявку
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
