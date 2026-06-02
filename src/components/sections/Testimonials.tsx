import { clinic, testimonials } from '../../data/clinic'
import { StarRating } from '../ui/StarRating'

function initials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              What our patients are saying
            </h2>
            <p className="mt-2 text-slate-600">Real reviews from Google Maps</p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-brand-50 px-5 py-3">
            <span className="text-3xl font-bold text-brand-700">{clinic.rating}</span>
            <div>
              <StarRating rating={clinic.rating} />
              <p className="text-xs text-slate-500">{clinic.reviewCount} reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((review) => (
            <article
              key={review.name}
              className="rounded-2xl border border-slate-100 bg-white p-6 card-shadow"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {initials(review.name)}
                </span>
                <div>
                  <p className="font-semibold text-slate-900">{review.name}</p>
                  <p className="text-xs text-slate-400">{review.time}</p>
                </div>
              </div>
              <div className="mt-3">
                <StarRating rating={review.rating} size="sm" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                &ldquo;{review.text}&rdquo;
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center">
          <a
            href={clinic.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-brand-600 hover:text-brand-700"
          >
            Read all reviews on Google Maps →
          </a>
        </p>
      </div>
    </section>
  )
}
