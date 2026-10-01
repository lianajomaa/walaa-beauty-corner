const items = [
  'Nails',
  'Gel & Poly Gel',
  'Nail Extensions',
  'Lash Extensions',
  'Medical Pedicure',
  'Bridal Makeup',
]

export default function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-y border-hairline bg-ink-2 py-4 lg:py-5"
    >
      <div className="inline-flex animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} className="display px-[18px] text-[21px] text-cream/70 lg:px-6 lg:text-[25px]">
            {item} <i className="align-middle text-[11px] not-italic text-sand">✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
