import usePageMeta from '../hooks/usePageMeta'
import PageHero from '../components/PageHero'
import Services from '../components/Services'
import Faq from '../components/Faq'
import BookButton from '../components/BookButton'

export default function ServicesPage() {
  usePageMeta({
    title: 'Services & Prices | Walaa Beauty Corner, Tyre',
    description:
      'Full price list — nails, gel, nail extensions, medical manicure and pedicure, lash extensions and bridal makeup in Tyre, Lebanon.',
  })

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Services & Pricing"
        intro="Clear services, beautiful results. Choose your look and book directly on WhatsApp — every price is in US dollars, and nothing here is a starting-from figure, it's what you pay. Walk-ins are welcome when there's space, but booking ahead means you won't wait."
      />
      <Services />
      <div className="px-5 pb-20 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-[1240px]">
          <p className="mb-5 text-[14px] text-muted">
            Not sure what to book? Send us a message and we'll help you choose.
          </p>
          <BookButton label="Ask on WhatsApp" className="w-full sm:w-auto" />
        </div>
      </div>
      <Faq />
    </>
  )
}
