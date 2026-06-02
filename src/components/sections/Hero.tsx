import { ArrowRight, Award, Users } from 'lucide-react'
import { clinic, images } from '../../data/clinic'
import { StarRating } from '../ui/StarRating'

export function Hero() {
  const parts = clinic.tagline.split(clinic.heroHighlight)

  return (
    <section id="home" className="hero-gradient overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="animate-fade-up">
          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
            {parts[0]}
            <span className="text-brand-600">{clinic.heroHighlight}</span>
            {parts[1] ?? ''}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
            {clinic.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-full border-2 border-brand-200 px-7 py-3.5 text-sm font-semibold text-brand-700 transition hover:border-brand-400 hover:bg-brand-50"
            >
              View Our Services
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-8">
            {clinic.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-slate-900 sm:text-3xl">{stat.value}</p>
                {'stars' in stat && stat.stars && (
                  <StarRating rating={clinic.rating} size="sm" className="mt-1" />
                )}
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative animate-fade-up lg:pl-4" style={{ animationDelay: '0.15s' }}>
          <div className="relative overflow-hidden rounded-3xl bg-brand-100 shadow-2xl shadow-brand-600/10 ring-1 ring-brand-100">
            <img
              src={images.drClinic}
              alt="Dr. Selamawit Moges at the dental clinic"
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="absolute -left-2 top-8 rounded-2xl bg-white px-4 py-3 shadow-lg card-shadow sm:-left-6">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                <Award className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">Top Rated</p>
                <p className="text-[10px] text-slate-500">Dental Center</p>
              </div>
            </div>
          </div>
          <div className="absolute -right-2 bottom-16 rounded-2xl bg-brand-600 px-4 py-3 text-white shadow-lg sm:-right-6">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                <Users className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold">Expert Team</p>
                <p className="text-[10px] text-brand-100">All dental specialties</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
