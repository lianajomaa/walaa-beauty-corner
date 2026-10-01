import { site } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'
import Hero from '../components/Hero'
import SectionHead from '../components/SectionHead'
import MoreLink from '../components/MoreLink'
import BookButton from '../components/BookButton'
import Reveal from '../components/Reveal'

const menu = [
  { n: '01', t: 'Nails', d: 'Manicures, extensions & detailed nail art.' },
  { n: '02', t: 'Lashes', d: 'From subtle definition to full glam.' },
  { n: '03', t: 'Makeup', d: 'Soft glam, evening looks & bridal makeup.' },
]

export default function Home() {
  usePageMeta({
    title: 'Walaa Beauty Corner | Nails, Lashes & Makeup in Tyre, Lebanon',
    description:
      'Nails, lash extensions, medical manicure and bridal makeup in Tyre. Book instantly on WhatsApp — Walaa Beauty Corner, Bitar Center, Tyre.',
  })

  return (
    <>
      <Hero />

      {/* services preview — three categories, kept short, pointing through
          to the full services page rather than listing prices here */}
      <section className="px-5 pb-20 pt-24 lg:px-10 lg:pb-28 lg:pt-32">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <SectionHead
              eyebrow="Services"
              title="Nails. Lashes. Makeup."
              aside="Everything you need, beautifully done."
            />
          </Reveal>
          <Reveal delay={120} className="mt-10 grid gap-4 sm:grid-cols-3">
            {menu.map((m) => (
              <div
                key={m.n}
                className="group card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sand/40 lg:p-7"
              >
                <span className="display flex h-9 w-9 items-center justify-center rounded-full bg-sand/18 text-[12px] text-gold-deep">
                  {m.n}
                </span>
                <p className="display mt-4 text-[21px] leading-tight lg:text-[23px]">{m.t}</p>
                <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">{m.d}</p>
              </div>
            ))}
          </Reveal>
          <Reveal delay={200} className="mt-9">
            <MoreLink to="/services">View services</MoreLink>
          </Reveal>
        </div>
      </section>

      {/* about teaser */}
      <section className="border-t border-line bg-beige-2 px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="label">The studio</p>
            <h2 className="display mt-4 text-[clamp(28px,6.4vw,46px)] leading-[1.1]">
              Created by Walaa. Made for you.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="text-[15px] leading-[1.9] text-muted">
              At Walaa Beauty Corner, beauty is personal. Every appointment is personally
              handled by Walaa, from your first WhatsApp message to the final touch.
            </p>
            <div className="mt-7">
              <MoreLink to="/about">Our story</MoreLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* social proof / feeling — an invitation rather than generic reviews */}
      <section className="relative overflow-hidden border-t border-line px-5 py-20 text-center lg:px-10 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-full w-[140%] -translate-x-1/2 opacity-70 blur-3xl"
          style={{ background: 'radial-gradient(ellipse at center, rgba(216,200,181,.1) 0%, rgba(216,200,181,0) 60%)' }}
        />
        <div className="relative mx-auto max-w-[640px]">
          <Reveal>
            <h2 className="display text-[clamp(26px,5.6vw,40px)] leading-[1.15]">
              A place you'll want to come back to.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.9] text-muted">
              Your beauty routine, your special occasions, your moments.
            </p>
          </Reveal>
          <Reveal delay={140} className="mt-8">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[46px] items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
            >
              Follow @walaa_beauty_corner
              <span className="block h-px w-8 bg-sand transition-all duration-300 group-hover:w-12" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* final CTA */}
      <section className="relative overflow-hidden border-t border-hairline bg-ink px-5 py-20 text-center lg:px-10 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-full w-[140%] -translate-x-1/2 opacity-80 blur-3xl"
          style={{ background: 'radial-gradient(ellipse at center, rgba(200,169,120,.16) 0%, rgba(200,169,120,0) 60%)' }}
        />
        <div className="relative mx-auto max-w-[720px]">
          <Reveal>
            <p className="label-on-dark">Visit</p>
            <h2 className="display mt-4 text-[clamp(28px,6.4vw,46px)] leading-[1.1] text-cream">
              Ready for your next look?
            </h2>
            <p className="mt-5 text-[15px] leading-[1.9] text-muted-dark">
              Book your appointment directly on WhatsApp.
            </p>
          </Reveal>
          <Reveal delay={140} className="mt-8 flex flex-col items-center gap-4">
            <BookButton label="Book your appointment" className="w-full sm:w-auto" />
            <MoreLink to="/visit" dark>Find us</MoreLink>
          </Reveal>
        </div>
      </section>
    </>
  )
}
