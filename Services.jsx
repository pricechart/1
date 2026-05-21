import {
  ArrowRight,
  Building2,
  Camera,
  CircleCheck,
  Clock,
  Droplets,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { Container, Eyebrow } from './ui'

const timeline = [
  { title: 'Заявка принята', meta: 'Сегодня, 14:02', done: true },
  { title: 'Мастер назначен', meta: 'Андрей К. · допуск 4 группы', done: true },
  { title: 'Приёмка инженером', meta: 'Проверка по чек-листу', done: false },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
      {/* Декоративные пятна */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl" />

      <Container className="relative grid items-center gap-14 py-16 lg:grid-cols-2 lg:gap-10 lg:py-24">
        {/* Левая колонка — текст */}
        <div className="reveal">
          <Eyebrow>IT-платформа эксплуатации зданий</Eyebrow>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">
            Умная эксплуатация зданий и быстрый ремонт{' '}
            <span className="relative whitespace-nowrap text-brand-600">
              в один клик
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-emerald-400"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9C40 3 160 3 198 9"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500">
            Забудьте о долгих ожиданиях. Вызывайте квалифицированных
            специалистов по обслуживанию инженерных сетей с гарантией качества
            и экспертной приёмкой.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cta"
              className="group flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-brand-600/30 transition hover:bg-brand-700"
            >
              Оставить заявку
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#b2b"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 text-base font-semibold text-brand-900 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <Building2 className="h-5 w-5 text-brand-600" />
              Для коммерческих объектов
            </a>
          </div>

          {/* Доверие */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-brand-900">
                4.9 из 5
              </span>
            </div>
            <span className="hidden h-4 w-px bg-slate-200 sm:block" />
            <p className="text-sm text-slate-500">
              Более <span className="font-semibold text-brand-900">12 000</span>{' '}
              закрытых заявок в Минске и области
            </p>
          </div>
        </div>

        {/* Правая колонка — макет заявки */}
        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-5 rounded-[2.75rem] bg-gradient-to-tr from-brand-300/40 to-emerald-300/40 blur-2xl" />

          <div className="relative rounded-3xl border border-slate-100 bg-white p-5 shadow-2xl shadow-brand-900/15 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-slate-400">Заявка</p>
                <p className="text-sm font-bold text-brand-900">№ SD-2418</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                В работе
              </span>
            </div>

            {/* Проблема */}
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-brand-50/80 p-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                <Droplets className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-brand-900">
                  Протечка под раковиной
                </p>
                <p className="truncate text-xs text-slate-400">
                  Кухня · ул. Притыцкого, 14
                </p>
              </div>
              <span className="ml-auto flex h-8 shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 text-xs font-medium text-slate-400 shadow-sm">
                <Camera className="h-3.5 w-3.5" /> 2
              </span>
            </div>

            {/* Таймлайн */}
            <div className="mt-4 space-y-3">
              {timeline.map((step) => (
                <div key={step.title} className="flex items-center gap-3">
                  {step.done ? (
                    <CircleCheck className="h-6 w-6 shrink-0 text-emerald-500" />
                  ) : (
                    <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-brand-200">
                      <span className="h-2 w-2 animate-ping rounded-full bg-brand-500" />
                      <span className="absolute h-2 w-2 rounded-full bg-brand-500" />
                    </span>
                  )}
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        step.done ? 'text-brand-900' : 'text-brand-600'
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="text-xs text-slate-400">{step.meta}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Цена */}
            <div className="mt-5 flex items-center justify-between border-t border-dashed border-slate-200 pt-4">
              <div>
                <p className="text-xs text-slate-400">Стоимость работ</p>
                <p className="text-xl font-extrabold text-brand-900">
                  от 45{' '}
                  <span className="text-sm font-semibold text-slate-400">
                    руб.
                  </span>
                </p>
              </div>
              <span className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white">
                Оплата после приёмки
              </span>
            </div>
          </div>

          {/* Плавающие бейджи */}
          <div
            className="absolute -left-4 top-24 hidden animate-float items-center gap-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-brand-900/10 sm:flex"
            style={{ animationDelay: '0s' }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-slate-400">Мастер в пути</p>
              <p className="text-sm font-bold text-brand-900">12 минут</p>
            </div>
          </div>

          <div
            className="absolute -right-3 bottom-16 hidden animate-float items-center gap-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl shadow-brand-900/10 sm:flex"
            style={{ animationDelay: '1.6s' }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-slate-400">Гарантия</p>
              <p className="text-sm font-bold text-brand-900">12 месяцев</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
