import { Shield, Smile, Sparkles, Sun, type LucideIcon } from 'lucide-react'
import { featuredServices } from '../../data/clinic'

const icons: Record<(typeof featuredServices)[number]['icon'], LucideIcon> = {
  sparkles: Sparkles,
  shield: Shield,
  smile: Smile,
  sun: Sun,
}

export function Services() {
  return (
    <section id="services" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            A complete range of dental services
          </h2>
          <p className="mt-4 text-slate-600">
            Preventive, restorative, orthodontic, and cosmetic care—delivered with modern
            technology and a gentle touch.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service) => {
            const Icon = icons[service.icon]
            return (
              <article
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white card-shadow transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-44 overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-white shadow-md">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <p className="mt-10 text-center">
          <a
            href="#contact"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            Need implants or pediatric care? Book a consultation →
          </a>
        </p>
      </div>
    </section>
  )
}
