import { Sparkles } from 'lucide-react'
import { clinic, navLinks } from '../../data/clinic'

const footerServices = [
  'Dental Hygiene',
  'Restorative Dentistry',
  'Orthodontics',
  'Cosmetic Dentistry',
  'Prosthetics & Implants',
  'Pediatric Care',
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-700 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-bold">{clinic.brandName}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-100">
              Specialized dental care in Addis Ababa—preventive, restorative, orthodontic,
              and cosmetic treatments for your whole family.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold transition hover:bg-white/20"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-bold transition hover:bg-white/20"
                aria-label="Instagram"
              >
                ig
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-brand-100">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-white">
                  Before & After
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-brand-100">
              {footerServices.map((s) => (
                <li key={s}>
                  <a href="#services" className="hover:text-white">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-brand-100">
              <li>{clinic.phone}</li>
              <li>{clinic.email}</li>
              <li className="leading-relaxed">{clinic.address}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 bg-brand-800 py-4 text-center text-xs text-brand-200">
        © {year} {clinic.name}. All rights reserved.
      </div>
    </footer>
  )
}
