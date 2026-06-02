import { smileResults } from '../../data/clinic'
import { CompareSlider } from '../ui/CompareSlider'

export function BeforeAfter() {
  const result = smileResults[0]

  return (
    <section id="results" className="relative overflow-hidden bg-brand-800 py-16 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(139,92,246,0.35),transparent_50%),radial-gradient(ellipse_at_80%_100%,rgba(45,212,191,0.2),transparent_45%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-200">
              Real results
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              See the <span className="text-teal-300">transformation</span>
            </h2>
            <p className="mt-4 max-w-md text-brand-100/90 leading-relaxed">
              {result.subtitle}. Drag the slider to compare the before and after—then imagine
              what we can do for your smile.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-brand-200">
                  Before
                </p>
                <img
                  src={result.before}
                  alt="Before treatment"
                  className="mt-2 aspect-[4/3] w-full rounded-lg object-cover object-[center_45%]"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-teal-400/40 bg-white/10 p-3 backdrop-blur-sm ring-1 ring-teal-400/30">
                <p className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
                  After
                </p>
                <img
                  src={result.after}
                  alt="After treatment"
                  className="mt-2 aspect-[4/3] w-full rounded-lg object-cover object-[center_45%]"
                />
              </div>
            </div>
          </div>

          <div>
            <CompareSlider
              beforeSrc={result.before}
              afterSrc={result.after}
              beforeAlt="Before smile"
              afterAlt="After smile"
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row">
          <p className="text-center text-sm text-brand-100 sm:text-left">
            <span className="font-semibold text-white">{result.treatment}</span>
            <span className="text-brand-200"> · {result.duration}</span>
          </p>
          <a
            href="#contact"
            className="rounded-full bg-white px-8 py-3.5 text-sm font-bold text-brand-800 shadow-lg transition hover:bg-brand-50"
          >
            Book your consultation
          </a>
        </div>
      </div>
    </section>
  )
}
