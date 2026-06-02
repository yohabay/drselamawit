import { Phone } from 'lucide-react'
import { clinic } from '../../data/clinic'

export function EmergencyBanner() {
  return (
    <section className="bg-brand-700 py-4">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center text-white sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="text-sm font-medium sm:text-base">
          <span className="font-bold">Dental emergency?</span> Call us now—we&apos;ll do our
          best to see you the same day.
        </p>
        <a
          href={`tel:${clinic.phoneTel}`}
          className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700 transition hover:bg-brand-50"
        >
          <Phone className="h-4 w-4" />
          {clinic.phone}
        </a>
      </div>
    </section>
  )
}
