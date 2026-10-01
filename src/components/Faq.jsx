import { useState } from 'react'
import { faq } from '../data/faq'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="scroll-mt-20 px-5 py-20 lg:px-10 lg:py-28">
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <div className="mx-auto max-w-[820px]">
        <p className="label">Questions</p>
        <h2 className="display mt-4 text-[clamp(28px,6.4vw,44px)] leading-[1.1]">
          Things people ask before they book.
        </h2>

        <div className="mt-10 border-t border-line">
          {faq.map((item, i) => {
            const open = openIndex === i
            return (
              <div key={item.q} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  className="flex min-h-[56px] w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-[15px] leading-snug lg:text-[16px]">{item.q}</span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-xl text-gold-deep transition-transform duration-300 ${
                      open ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  className={`grid transition-all duration-300 ${
                    open ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <p className="overflow-hidden text-[14px] leading-[1.9] text-muted">{item.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
