import WhatsAppIcon from './WhatsAppIcon'
import { site } from '../data/site'

// The floating chat bubble — fixed to the corner on every page, independent
// of whatever CTA is in the header or hero. This is usually what people
// mean by "the WhatsApp icon" on a business site.
export default function WhatsAppFloat() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-sand text-ink shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] transition-transform duration-200 ease-out hover:scale-105 active:scale-95 lg:bottom-7 lg:left-7"
    >
      <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-sand/50 [animation-duration:2.5s]" />
      <WhatsAppIcon className="relative h-6 w-6" />
    </a>
  )
}
