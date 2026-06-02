import { clinic } from '../../data/clinic'

export function StickyBookBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <div className="flex gap-2">
        <a
          href={`tel:${clinic.phoneTel}`}
          className="flex-1 rounded-full border-2 border-brand-600 py-3 text-center text-sm font-semibold text-brand-600"
        >
          Call
        </a>
        <a
          href="#contact"
          className="flex-[2] rounded-full bg-brand-600 py-3 text-center text-sm font-semibold text-white"
        >
          Book Appointment
        </a>
      </div>
    </div>
  )
}
