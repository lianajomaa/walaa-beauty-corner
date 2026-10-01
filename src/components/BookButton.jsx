import { useRef } from 'react'
import WhatsAppIcon from './WhatsAppIcon'
import { site } from '../data/site'

export default function BookButton({ label = 'Book on WhatsApp', className = '' }) {
  const ref = useRef(null)
  const pressed = useRef(false)

  // Magnetic hover: the button nudges toward the cursor, then a slight press
  // scale on click, all driven from one inline transform so nothing fights
  // with a CSS class for the same property. Skipped entirely on touch.
  const applyTransform = (x, y) => {
    const el = ref.current
    if (!el) return
    const scale = pressed.current ? 0.96 : 1
    el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
  }

  const handleMove = (e) => {
    if (!window.matchMedia?.('(pointer: fine)').matches) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * 0.22
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35
    applyTransform(x, y)
  }
  const handleLeave = () => {
    pressed.current = false
    if (ref.current) ref.current.style.transform = ''
  }
  const handleDown = () => {
    pressed.current = true
    applyTransform(0, 0)
  }
  const handleUp = () => {
    pressed.current = false
    applyTransform(0, 0)
  }

  return (
    <a
      ref={ref}
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseDown={handleDown}
      onMouseUp={handleUp}
      className={`inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full
        bg-sand px-5 text-[10.5px] font-semibold uppercase tracking-[0.16em]
        text-ink transition-[transform,box-shadow,filter] duration-200 ease-out
        hover:brightness-110 hover:shadow-[0_12px_28px_-10px_rgba(183,164,125,0.5)]
        active:duration-100 ${className}`}
    >
      <WhatsAppIcon />
      {label}
    </a>
  )
}
