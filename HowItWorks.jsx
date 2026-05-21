import { MapPin, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { Container, Logo } from './ui'

const columns = [
  {
    title: 'Услуги',
    links: [
      { label: 'Сантехнические работы', href: '#services' },
      { label: 'Электромонтаж', href: '#services' },
      { label: 'Мелкий бытовой ремонт', href: '#services' },
      { label: 'B2B-обслуживание', href: '#b2b' },
    ],
  },
  {
    title: 'Компания',
    links: [
      { label: 'Как это работает', href: '#how' },
      { label: 'Тарифы', href: '#pricing' },
      { label: 'Отзывы', href: '#cta' },
      { label: 'Стать мастером', href: '#cta' },
    ],
  },
]

const socials = [
  { icon: Send, href: '#', label: 'Telegram' },
  { icon: MessageCircle, href: '#', label: 'Viber' },
  { icon: Phone, href: 'tel:+375291234567', label: 'Телефон' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <Container className="py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* О компании */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-100/80">
              IT-платформа для умной эксплуатации зданий и быстрого ремонта.
              Квалифицированные мастера, гарантия качества и экспертная приёмка.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-brand-100 transition hover:bg-brand-600 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Ссылки */}
          {columns.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-brand-100/80 transition hover:text-emerald-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Контакты */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Контакты
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="tel:+375291234567"
                  className="flex items-center gap-3 transition hover:text-emerald-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                  +375 29 123-45-67
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@smartdom.by"
                  className="flex items-center gap-3 transition hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                  hello@smartdom.by
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span className="text-brand-100/80">
                  Минск, пр-т Независимости, 40 — приём заявок 24/7
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Нижняя строка */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-brand-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SmartDom. Все права защищены.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="transition hover:text-emerald-400">
              Политика конфиденциальности
            </a>
            <a href="#" className="transition hover:text-emerald-400">
              Публичная оферта
            </a>
            <span>ООО «СмартДом», УНП 000000000</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
