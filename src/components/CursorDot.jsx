import { useEffect, useRef } from 'react'

// A small trailing ring that eases toward the cursor and swells slightly
// over links/buttons — the one piece of ambient motion that runs across
// the whole site, not just the hero. Desktop pointer only.
export default function CursorDot() {
  const dotRef = useRef(null)
  const pos = useRef({ x: -100, y: -100 })
  const target = useRef({ x: -100, y: -100 })

  useEffect(() => {
    if (!window.matchMedia?.('(pointer: fine)').matches) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const el = dotRef.current
    if (!el) return

    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY }
      const hovering = e.target.closest?.('a, button, [role="tab"]')
      el.dataset.active = hovering ? 'true' : 'false'
    }
    const onLeave = () => {
      target.current = { x: -100, y: -100 }
    }

    let raf
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.18
      pos.current.y += (target.current.y - pos.current.y) * 0.18
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-8 w-8 rounded-full border border-sand/50 opacity-0 transition-[width,height,opacity,background-color] duration-200 ease-out data-[active=true]:h-11 data-[active=true]:w-11 data-[active=true]:bg-sand/10 lg:block motion-safe:opacity-70"
    />
  )
}
