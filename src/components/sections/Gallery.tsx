import { useState } from 'react'
import { X } from 'lucide-react'
import { galleryImages } from '../../data/clinic'

export function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section id="gallery" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Inside our clinic
          </h2>
          <p className="mt-4 text-slate-600">
            Modern facilities designed for comfort, hygiene, and precision care.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              type="button"
              onClick={() => setLightbox(i)}
              className={`overflow-hidden rounded-2xl ring-2 ring-transparent transition hover:ring-brand-300 focus:outline-none focus:ring-brand-500 ${i === 0 ? 'col-span-2 row-span-2 md:col-span-1 md:row-span-2' : ''}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`h-full min-h-[140px] w-full object-cover transition hover:scale-105 md:min-h-[200px] ${img.position}`}
              />
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].alt}
            className="max-h-[90vh] max-w-full rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
