import { clinic } from '../../data/clinic'

export function PlanVisit() {
  return (
    <section className="section-gradient py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Plan your visit
          </h2>
          <p className="mt-4 max-w-md text-slate-600">
            We&apos;re open seven days a week. Walk-ins welcome when available—booking ahead
            helps us prepare for your care.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-700"
          >
            Book Appointment
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/90 p-6 shadow-lg backdrop-blur sm:p-8">
          <h3 className="mb-4 text-lg font-bold text-slate-900">Opening hours</h3>
          <ul className="divide-y divide-slate-100">
            {clinic.hours.map((row) => (
              <li
                key={row.day}
                className="flex justify-between gap-4 py-3 text-sm first:pt-0 last:pb-0"
              >
                <span className="font-medium text-slate-700">{row.day}</span>
                <span className="text-slate-600">{row.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
