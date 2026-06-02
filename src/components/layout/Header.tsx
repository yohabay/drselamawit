import { useState } from 'react'
import { Menu, Phone, Sparkles, X } from 'lucide-react'
import { clinic, navLinks } from '../../data/clinic'
import { cn } from '../../lib/utils'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold text-slate-900 sm:text-base">
              {clinic.brandName}
            </span>
            <span className="hidden text-[10px] text-slate-500 sm:block">
              {clinic.logoSubtitle}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-brand-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${clinic.phoneTel}`}
            className="flex items-center gap-2 text-sm font-semibold text-slate-700"
          >
            <Phone className="h-4 w-4 text-teal-500" />
            {clinic.phone}
          </a>
          <a
            href="#contact"
            className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition hover:bg-brand-700"
          >
            Book Appointment
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-700 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          'border-t border-slate-100 bg-white px-4 py-4 lg:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 text-slate-700"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href={`tel:${clinic.phoneTel}`} className="py-2 font-semibold text-brand-600">
            {clinic.phone}
          </a>
          <a
            href="#contact"
            className="mt-2 rounded-full bg-brand-600 py-3 text-center font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Book Appointment
          </a>
        </nav>
      </div>
    </header>
  )
}
