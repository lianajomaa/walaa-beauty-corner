import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import Gallery from '../components/Gallery'
import BookButton from '../components/BookButton'
import { site } from '../data/site'

export default function GalleryPage() {
  usePageMeta({
    title: 'Gallery | Walaa Beauty Corner, Tyre',
    description:
      'Nails, lashes and makeup done at Walaa Beauty Corner in Tyre, Lebanon. Recent work from the studio.',
  })

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Portfolio"
        intro="Nails, lashes, makeup and everything in between. What's on this page is a small selection; Instagram gets updated far more often, so if you want to see what's being done this week, that's the place."
      />
      <div className="px-5 pb-16 lg:px-10 lg:pb-20">
        <div className="mx-auto max-w-[1240px]">
          <Gallery showFilters />
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[46px] items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em]"
          >
            @walaa_beauty_corner
            <span className="block h-px w-8 bg-sand" />
          </a>
        </div>
      </div>

      <section className="relative overflow-hidden border-t border-hairline bg-ink px-5 py-20 text-center lg:px-10 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-full w-[140%] -translate-x-1/2 opacity-80 blur-3xl"
          style={{ background: 'radial-gradient(ellipse at center, rgba(200,169,120,.16) 0%, rgba(200,169,120,0) 60%)' }}
        />
        <div className="relative mx-auto max-w-[640px]">
          <h2 className="display text-[clamp(26px,5.6vw,40px)] leading-[1.15] text-cream">
            Like what you see?
          </h2>
          <p className="mt-4 text-[15px] leading-[1.9] text-muted-dark">Let's create your look.</p>
          <div className="mt-8">
            <BookButton label="Book on WhatsApp" className="w-full sm:w-auto" />
          </div>
        </div>
      </section>
    </>
  )
}
