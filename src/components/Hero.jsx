import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import BookButton from './BookButton'
import TiltPhoto from './TiltPhoto'

// The source photo is 1097×1434 — locking the box to that exact ratio
// (rather than a fixed height with object-cover) means the photo is shown
// completely at every viewport width, full-bleed, with nothing cropped off.
const HERO_RATIO = '1097/1434'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  const step = (extra = '') =>
    `transition-all duration-700 ease-out ${extra} ${
      mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
    }`

  return (
    <section id="top" className="relative overflow-hidden bg-ink">
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: HERO_RATIO }}>
        <TiltPhoto
          src="/images/hero.webp"
          alt="Bridal makeup application at Walaa Beauty Corner, Tyre"
          label="hero photo"
          placeholderClass="from-[#2B2617] via-[#1B170F] to-[#0E0C09]"
          className="h-full w-full"
          overscan={false}
        />

        {/* scrim so the fixed nav stays legible at the very top, and the
            headline stays legible at the bottom, over the photo itself */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-linear-to-b from-ink/75 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[62%] bg-linear-to-t from-ink via-ink/75 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-7 text-center text-cream sm:px-8 lg:px-10 lg:pb-10">
          <span className={`glass inline-flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3.5 text-[10px] uppercase tracking-[0.22em] text-cream ${step()}`}>
            <span className="block h-1.5 w-1.5 rounded-full bg-sand" />
            {site.area} · {site.city}
          </span>

          <h1 className={`display mt-3 text-[clamp(30px,7.2vw,58px)] leading-[1.06] text-balance lg:mt-4 lg:text-[clamp(40px,4vw,56px)] ${step()}`}>
            Your beauty, <span className="italic text-sand">elevated.</span>
          </h1>

          <p className={`mx-auto mt-2 max-w-[42ch] text-[13.5px] leading-[1.6] text-[#DCD6C6] lg:text-[15px] ${step()}`}>
            From everyday beauty to the moments that deserve a little more.
          </p>

          <div className={`mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:mt-6 ${step()}`}>
            <BookButton label="Book on WhatsApp" />
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:text-sand"
            >
              See prices
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}