import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import MoreLink from '../components/MoreLink'
import TiltPhoto from '../components/TiltPhoto'
import Reveal from '../components/Reveal'
import BookButton from '../components/BookButton'
import { site } from '../data/site'

const highlights = [
  { n: '3-in-1', t: 'Nails, lashes, makeup', d: 'One studio, one appointment. Nothing needs a trip across town.' },
  { n: '100%', t: 'Tools sterilised', d: 'Between every single client — medical manicure included, not an extra.' },
]

// The Arabic founder story, kept exactly as written — not translated or
// paraphrased, since it's Walaa's own words about the salon closing during
// the war and choosing to rebuild it. Rendered right-to-left in an
// Arabic-capable font rather than forced into the site's Latin serif.
const founderStoryAr = [
  { text: 'بدأت من جديد. وبنفس الشغف.', heading: true },
  { text: 'بعض البدايات ما بتكون سهلة، بس بتكون أقوى.' },
  {
    text: 'بعد ما توقّف صالون ولاء خلال الحرب، اختارت ترجع وتبني من جديد — مكان يحمل اسمها، شغفها، وكل التفاصيل اللي بتحبها.',
  },
  {
    text: 'واليوم، في Walaa Beauty Corner، بتقدّم الأظافر، الرموش والمكياج بلمسة شخصية، من أول موعد لآخر تفصيل.',
  },
  { text: 'نفس الشغف. بداية جديدة. والجمال مستمر.', accent: true },
]

export default function AboutPage() {
  usePageMeta({
    title: 'About | Walaa Beauty Corner, Tyre',
    description:
      'Created by Walaa — a nails, lashes and makeup studio in Bitar Center, Tyre, personally run by Walaa herself. Prices published up front, tools sterilised between every client.',
  })

  return (
    <>
      <PageHero
        eyebrow="The studio"
        title="Created by Walaa."
        intro="At Walaa Beauty Corner, beauty is personal. Located in Bitar Center, Tyre, the salon brings together nails, lashes and makeup, all personally done by Walaa — with the same care, precision and attention to detail in every appointment. From your everyday beauty routine to the moments you'll remember forever, every look is created to feel effortlessly yours."
      />

      {/* profile — the full photograph, full width, nothing cropped off
          (the box is locked to the photo's own 1124×1399 ratio), with her
          story sitting right underneath rather than squeezed beside it */}
      <section className="border-b border-line pb-16 lg:pb-20">
        <Reveal>
          <div className="relative w-full overflow-hidden" style={{ aspectRatio: '1124/1399' }}>
            <TiltPhoto
              src="/images/about.webp"
              alt="Lash extensions being applied at Walaa Beauty Corner, Tyre"
              label="Studio photo"
              placeholderClass="from-[#3B3424] via-[#241F14] to-[#0E0C09]"
              className="h-full w-full"
              overscan={false}
            />
            <div className="animate-float glass absolute bottom-5 left-5 z-20 rounded-2xl px-4 py-3 lg:bottom-8 lg:left-8">
              <p className="label-on-dark">Walaa</p>
              <p className="mt-1 text-[12.5px] text-[#DCD6C6] lg:text-[13px]">Founder &amp; lead artist</p>
            </div>
          </div>
        </Reveal>

        <div className="px-5 pt-12 text-center lg:px-10 lg:pt-16">
          <Reveal className="mx-auto flex max-w-[640px] items-center justify-center gap-4">
            <span className="block h-px w-10 bg-sand" />
            <p className="display text-[19px] italic text-ink lg:text-[22px]">Your beauty. Her craft.</p>
            <span className="block h-px w-10 bg-sand" />
          </Reveal>

          <Reveal delay={120} className="mx-auto mt-10 grid max-w-[720px] gap-8 text-left sm:grid-cols-2">
            {highlights.map((s) => (
              <div key={s.t} className="flex gap-4">
                <span className="display shrink-0 text-[20px] text-gold-deep lg:text-[22px]">{s.n}</span>
                <div>
                  <p className="display text-[17px] leading-tight lg:text-[18px]">{s.t}</p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.7] text-muted">{s.d}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* her story — the real thing, in her own words, rather than a
          translated or paraphrased English version */}
      <section className="px-5 pb-20 lg:px-10 lg:pb-28">
        <Reveal className="mx-auto max-w-[1240px]">
          <div className="rounded-2xl border border-hairline bg-ink-2 px-6 py-10 lg:px-14 lg:py-16">
            <p className="label-on-dark text-right lg:text-left">In her own words</p>
            <div className="mt-6 max-w-[720px] lg:ml-auto">
              {founderStoryAr.map((line, i) => (
                <p
                  key={i}
                  dir="rtl"
                  lang="ar"
                  className={`arabic text-right ${
                    line.heading
                      ? 'text-[clamp(24px,4vw,34px)] text-cream'
                      : line.accent
                        ? 'mt-5 text-[16px] text-sand lg:text-[18px]'
                        : 'mt-5 text-[15px] text-[#DCD6C6] lg:text-[16.5px]'
                  }`}
                >
                  {line.text}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* closing CTA — mirrors the home page's book band, so about isn't a dead end */}
      <section className="relative overflow-hidden border-t border-hairline bg-ink px-5 py-20 text-center lg:px-10 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-full w-[140%] -translate-x-1/2 opacity-80 blur-3xl"
          style={{ background: 'radial-gradient(ellipse at center, rgba(200,169,120,.16) 0%, rgba(200,169,120,0) 60%)' }}
        />
        <div className="relative mx-auto max-w-[720px]">
          <Reveal>
            <p className="label-on-dark">Come see it yourself</p>
            <h2 className="display mt-4 text-[clamp(28px,6.4vw,46px)] leading-[1.1] text-cream">{site.address}</h2>
            <p className="mt-5 text-[15px] leading-[1.9] text-muted-dark">
              Or see what's actually on the price list first.
            </p>
          </Reveal>
          <Reveal delay={140} className="mt-8 flex flex-col items-center gap-4">
            <BookButton label="Book with Walaa" className="w-full sm:w-auto" />
            <MoreLink to="/services" dark>See what we do</MoreLink>
          </Reveal>
        </div>
      </section>
    </>
  )
}
