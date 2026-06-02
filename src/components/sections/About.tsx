import { Check } from 'lucide-react'
import { aboutHighlights, images } from '../../data/clinic'

export function About() {
  return (
    <section id="about" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl shadow-xl">
            <img
              src={images.drPortrait}
              alt="Dr. Selamawit Moges — Founder & Clinical Director"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-4 -right-2 max-w-[220px] rounded-2xl bg-brand-600 p-4 text-white shadow-xl sm:-right-6">
            <p className="text-2xl font-bold">15+</p>
            <p className="text-sm text-brand-100">yrs of dental excellence in Addis Ababa</p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Meet Dr. Selamawit & our caring team
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            Dr. Selamawit Moges founded one of Ethiopia&apos;s leading specialized dental
            centers—combining world-class training with compassionate, patient-first care.
            Alongside specialists like Dr. Marta, our team works together so you receive the
            right treatment at a time that suits you.
          </p>
          <ul className="mt-6 space-y-3">
            {aboutHighlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="#doctors"
            className="mt-8 inline-block rounded-full bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-700"
          >
            Meet our doctors
          </a>
        </div>
      </div>
    </section>
  )
}
