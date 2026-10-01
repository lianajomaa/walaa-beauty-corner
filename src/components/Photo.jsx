import { useState } from 'react'

/**
 * A photo that degrades gracefully: if the optimized image hasn't been
 * generated yet (npm run images), a soft gradient + a small brand mark
 * shows instead of a broken image icon or a caption describing a photo
 * that isn't actually there.
 */
export default function Photo({ src, alt, placeholderClass = '', label, className = '', zoom = false, fit = 'cover' }) {
  const [failed, setFailed] = useState(false)

  // If the caller's className already sets positioning (e.g. "absolute inset-0"
  // to place the photo within a parent section), don't also apply our own
  // `relative` — Tailwind doesn't guarantee className string order wins, so
  // "relative" and "absolute" landing on the same box can silently collide
  // and collapse the wrapper to zero height, hiding the photo entirely.
  const ownsPosition = /\b(absolute|fixed|sticky|static)\b/.test(className)

  return (
    <div className={`${ownsPosition ? '' : 'relative'} ${zoom ? 'group' : ''} overflow-hidden ${className}`}>
      <div className={`absolute inset-0 bg-linear-to-br ${placeholderClass}`} />
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${
            zoom ? 'transition-transform duration-700 ease-out group-hover:scale-[1.06]' : ''
          }`}
        />
      )}
      {zoom && !failed && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 ring-1 ring-inset ring-sand/40 transition-opacity duration-500 group-hover:opacity-100"
        />
      )}
      {failed && (
        <div className="absolute inset-0 flex items-end justify-between p-3">
          <span className="display flex h-7 w-7 items-center justify-center rounded-full bg-cream/10 text-[11px] text-cream/60">
            W
          </span>
          {label && (
            <span className="text-[8.5px] uppercase tracking-[0.2em] text-cream/35">{label}</span>
          )}
        </div>
      )}
    </div>
  )
}
