import { MessageCircle } from 'lucide-react'
import { clinic } from '../../data/clinic'

export function WhatsAppButton() {
  const url = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent('Hello, I would like to book a dental appointment.')}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl md:bottom-6"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
