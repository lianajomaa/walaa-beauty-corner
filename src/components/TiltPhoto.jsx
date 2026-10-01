import { useEffect, useRef } from 'react'
import Photo from './Photo'

/**
 * A photo panel that gently tilts toward the cursor (desktop, fine-pointer
 * only, respects prefers-reduced-motion) — the same interaction Hero uses,
 * pulled out so About (and anything else) can share it instead of a flat,
 * static image. `fit="contain"` shows the whole photo with nothing cropped
 * off; pair it with a panel background so any letterboxed edge reads as a
 * deliberate frame rather than empty space.
 */
export default function TiltPhoto({
  src,
  alt,
  label,
  placeholderClass = '',
  className = '',
  panelClassName = '',
  fit = 'cover',
  kenBurns = false,
  overscan = true,
}) {
  const stageRef = useRef(null)
  const tiltRef = useRef(null)

  useEffect(() => {
    const stage = stageRef.current
    const tilt = tiltRef.current
    if (!stage || !tilt) return
    if (!window.matchMedia?.('(pointer: fine)').matches) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    let raf = null
    const handleMove = (e) => {
      const r = stage.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width - 0.5
      const py = (e.clientY - r.top) / r.height - 0.5
      if (raf) cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        tilt.style.transform = `scale(1.015) rotateX(${(-py * 3).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg) translate3d(${(-px * 8).toFixed(1)}px, ${(-py * 6).toFixed(1)}px, 0)`
      })
    }
    const handleLeave = () => {
      if (raf) cancelAnimationFrame(raf)
      tilt.style.transform = ''
    }
    stage.addEventListener('mousemove', handleMove)
    stage.addEventListener('mouseleave', handleLeave)
    return () => {
      stage.removeEventListener('mousemove', handleMove)
      stage.removeEventListener('mouseleave', handleLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={stageRef}
      style={{ perspective: '1400px' }}
      className={`relative overflow-hidden ${panelClassName} ${className}`}
    >
      <div className={overscan ? 'absolute -inset-[3%]' : 'absolute inset-0'}>
        <div
          ref={tiltRef}
          className="h-full w-full will-change-transform"
          style={{ transformStyle: 'preserve-3d', transition: 'transform 500ms cubic-bezier(0.22,1,0.36,1)' }}
        >
          <div className={kenBurns ? 'animate-kenburns h-full w-full' : 'h-full w-full'}>
            <Photo
              src={src}
              alt={alt}
              label={label}
              placeholderClass={placeholderClass}
              fit={fit}
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
