import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import BookButton from './BookButton'
import WhatsAppIcon from './WhatsAppIcon'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      {/* Always a solid espresso bar rather than transparent-until-scroll —
          with most pages now light (ivory), a transparent nav had nothing
          reliable behind it to contrast against. A permanent dark navbar
          also matches the brief directly: nav background is espresso,
          full stop, on every page. */}
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b border-hairline bg-ink text-cream transition-shadow duration-500 ${
          scrolled || open ? 'shadow-[0_8px_30px_-12px_rgba(0,0,0,0.45)]' : ''
        }`}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3.5 lg:px-10">
          <Link to="/" className="block py-1 leading-none text-cream" aria-label={`${site.name} — home`}>
            <span className="display block text-[23px] uppercase tracking-[0.16em]">Walaa</span>
            <span className="mt-[5px] block text-[7.5px] font-medium uppercase tracking-[0.4em] text-sand">
              Beauty Corner
            </span>
          </Link>

          <nav className="hidden lg:block">
            <ul className="flex gap-8 text-[11.5px] font-medium uppercase tracking-[0.18em]">
              {site.nav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `relative py-1.5 transition-colors duration-300 hover:text-cream after:absolute after:bottom-0 after:left-0 after:h-px after:bg-sand after:transition-all ${
                        isActive ? 'text-cream after:w-full' : 'text-muted-dark after:w-0 hover:after:w-full'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Wrapped rather than passed as "hidden lg:inline-flex" directly — Tailwind
              doesn't guarantee className string order wins, so that combined with
              BookButton's own unconditional "inline-flex" base class can collide and
              leave the button visible on mobile regardless of "hidden". */}
          <div className="hidden lg:block">
            <BookButton />
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-1.5 flex h-[46px] w-[46px] flex-col items-end justify-center gap-1.5 lg:hidden"
          >
            <span
              className={`block h-[1.5px] rounded bg-cream transition-all duration-300 ${
                open ? 'w-6 translate-y-[3.75px] rotate-45' : 'w-[26px]'
              }`}
            />
            <span
              className={`block h-[1.5px] rounded bg-cream transition-all duration-300 ${
                open ? 'w-6 -translate-y-[3.75px] -rotate-45' : 'w-[18px]'
              }`}
            />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-ink px-5 pb-7 pt-[84px] text-cream transition-all duration-500 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3.5 opacity-0'
        }`}
      >
        <nav className="mt-2">
          <ul>
            {site.nav.map((item, i) => (
              <li key={item.to} className="border-b border-hairline">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  style={{ transitionDelay: open ? `${0.1 + i * 0.06}s` : '0s' }}
                  className={`display block py-[19px] text-[31px] transition-all duration-500 ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="border-b border-hairline">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{ transitionDelay: open ? '0.34s' : '0s' }}
                className={`display block py-[19px] text-[31px] transition-all duration-500 ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                Instagram
              </a>
            </li>
          </ul>
        </nav>

        <div className={`transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-[12.5px] leading-[1.9] text-muted-dark">
            {site.address}
            <br />
            <a href={site.phoneHref} className="text-cream">
              {site.phone}
            </a>
          </p>
          <div className="mt-3.5 flex gap-2.5">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2.5 rounded-full bg-sand px-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full border border-cream/30 px-5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-cream"
            >
              Call
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
