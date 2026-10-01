import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import BookButton from '../components/BookButton'
import InstagramIcon from '../components/InstagramIcon'
import { site } from '../data/site'

const info = [
  { t: 'Location', v: `${site.area}, ${site.city}` },
  { t: 'Bookings', v: 'Appointments are booked through WhatsApp — send the service and day you want.' },
  { t: 'Hours', v: 'By appointment. Message on WhatsApp for what\'s open today.' },
  { t: 'Contact', v: site.phone, href: site.phoneHref },
]

export default function VisitPage() {
  usePageMeta({
    title: 'Visit & Contact | Walaa Beauty Corner, Tyre',
    description:
      'Find Walaa Beauty Corner at Bitar Center, Tyre, Lebanon. Book by WhatsApp on +961 78 732 206.',
  })

  return (
    <>
      <PageHero
        eyebrow="Visit"
        title="Visit Us"
        intro={`${site.name} — ${site.area}, ${site.city}, ${site.country}.`}
      />

      <div className="px-5 pb-16 lg:px-10 lg:pb-20">
        <div className="mx-auto max-w-[1240px]">
          <div className="relative overflow-hidden rounded-sm border border-line">
            <iframe
              title={`Map to ${site.name}, ${site.address}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&z=15&output=embed`}
              className="h-[280px] w-full grayscale contrast-[0.92] sepia-[0.08] lg:h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex min-h-[46px] items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
          >
            Get directions
            <span className="block h-px w-8 bg-sand transition-all duration-300 group-hover:w-12" />
          </a>
        </div>
      </div>

      <section className="px-5 pb-20 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-[1240px]">
          <p className="label">Getting here</p>
          <div className="mt-6 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {info.map((item) => (
              <div key={item.t}>
                <h2 className="text-[9.5px] font-medium uppercase tracking-[0.24em] text-gold-deep">{item.t}</h2>
                {item.href ? (
                  <a href={item.href} className="mt-3 block text-[15px] leading-[1.8] text-ink">
                    {item.v}
                  </a>
                ) : (
                  <p className="mt-3 max-w-[26ch] text-[14px] leading-[1.8] text-muted">{item.v}</p>
                )}
              </div>
            ))}
          </div>
          <div className="mt-10">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-ink/20 px-5 text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-sand hover:text-gold-deep"
            >
              <InstagramIcon />
              @walaa_beauty_corner
            </a>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-hairline bg-ink px-5 py-20 text-center lg:px-10 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-full w-[140%] -translate-x-1/2 opacity-80 blur-3xl"
          style={{ background: 'radial-gradient(ellipse at center, rgba(200,169,120,.16) 0%, rgba(200,169,120,0) 60%)' }}
        />
        <div className="relative mx-auto max-w-[640px]">
          <h2 className="display text-[clamp(26px,5.6vw,40px)] leading-[1.15] text-cream">
            Your next beauty appointment is one message away.
          </h2>
          <div className="mt-8">
            <BookButton label="Book on WhatsApp" className="w-full sm:w-auto" />
          </div>
        </div>
      </section>
    </>
  )
}
