import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { Container, Logo } from './ui'

const navItems = [
  { label: 'Услуги', href: '#services' },
  { label: 'Как это работает', href: '#how' },
  { label: 'B2B-клиентам', href: '#b2b' },
  { label: 'Тарифы', href: '#pricing' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      id="top"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-100 bg-white/85 backdrop-blur-lg'
          : 'border-b border-transparent'
      }`}
    >
      <Container className="flex h-18 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-700"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href="tel:+375291234567"
            className="flex items-center gap-2 text-sm font-semibold text-brand-900 transition-colors hover:text-brand-600"
          >
            <Phone className="h-4 w-4 text-emerald-500" />
            +375 29 123-45-67
          </a>
          <a
            href="#cta"
            className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 hover:shadow-brand-700/30"
          >
            Вызвать мастера
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-brand-900 transition hover:bg-slate-100 lg:hidden"
          aria-label="Открыть меню"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {/* Мобильное меню */}
      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 transition hover:bg-brand-50 hover:text-brand-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-xl bg-brand-600 px-5 py-3 text-center text-base font-semibold text-white shadow-lg shadow-brand-600/25"
            >
              Вызвать мастера
            </a>
          </Container>
        </div>
      )}
    </header>
  )
}
