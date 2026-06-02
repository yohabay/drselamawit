import { Mail, MapPin } from 'lucide-react'
import { clinic } from '../../data/clinic'

export function TopBar() {
  return (
    <div className="hidden border-b border-slate-100 bg-white text-xs text-slate-500 sm:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${clinic.email}`}
            className="flex items-center gap-1.5 hover:text-brand-600"
          >
            <Mail className="h-3.5 w-3.5 text-teal-500" />
            {clinic.email}
          </a>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-teal-500" />
            Bole, Addis Ababa
          </span>
        </div>
        <p>Open daily · 8:00 AM – 6:00 PM</p>
      </div>
    </div>
  )
}
