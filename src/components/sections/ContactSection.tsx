import { useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { clinic, formServices } from '../../data/clinic'

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = data.get('name')
    const phone = data.get('phone')
    const service = data.get('service')
    const message = data.get('message')
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nService: ${service}\n\n${message}`,
    )
    window.location.href = `mailto:${clinic.email}?subject=Appointment Request&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Book your appointment
            </h2>
            <p className="mt-4 text-slate-600">
              Fill out the form or call us directly. We&apos;ll confirm your visit as soon as
              possible.
            </p>

            <ul className="mt-8 space-y-5">
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Address</p>
                  <p className="text-sm text-slate-600">{clinic.address}</p>
                  <a
                    href={clinic.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-brand-600"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Phone</p>
                  <a
                    href={`tel:${clinic.phoneTel}`}
                    className="text-sm text-brand-600 hover:underline"
                  >
                    {clinic.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <a
                    href={`mailto:${clinic.email}`}
                    className="text-sm text-brand-600 hover:underline"
                  >
                    {clinic.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-600">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Hours</p>
                  <p className="text-sm text-slate-600">Daily · 8:00 AM – 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8">
            {submitted ? (
              <div className="py-12 text-center">
                <p className="text-lg font-semibold text-brand-700">Thank you!</p>
                <p className="mt-2 text-slate-600">
                  Your email app should open with your request. We&apos;ll be in touch soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-brand-600"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    placeholder="+251 ..."
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
                    Email (optional)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="service"
                    className="mb-1 block text-sm font-medium text-slate-700"
                  >
                    Service
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  >
                    <option value="">Select a service</option>
                    {formServices.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1 block text-sm font-medium text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    placeholder="Preferred date, concerns, or questions..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-brand-600 py-4 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700"
                >
                  Request Appointment
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
          <iframe
            title="Dr Selamawit Dental Center location"
            src={clinic.mapEmbed}
            width="100%"
            height="360"
            className="border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
