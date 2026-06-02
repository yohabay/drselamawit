import { team } from '../../data/clinic'

function initials(name: string) {
  return name
    .replace(/^Dr\.?\s*/i, '')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function Team() {
  return (
    <section id="doctors" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Our doctors
          </h2>
          <p className="mt-4 text-slate-600">
            Experienced specialists dedicated to your comfort and results.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
          {team.map((doctor) => (
            <article
              key={doctor.name}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white card-shadow"
            >
              {doctor.image ? (
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="h-72 w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-72 flex-col items-center justify-center bg-gradient-to-br from-brand-600 to-brand-800 px-6 text-center">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white/15 text-3xl font-bold text-white">
                    {initials(doctor.name)}
                  </span>
                  <p className="mt-4 text-sm text-brand-100">Photo coming soon</p>
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">{doctor.name}</h3>
                <p className="text-sm font-medium text-brand-600">{doctor.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{doctor.bio}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  Book with {doctor.name.split(' ')[1] ?? 'us'} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
