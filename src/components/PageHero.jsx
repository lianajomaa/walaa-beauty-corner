export default function PageHero({ eyebrow, title, intro }) {
  return (
    <section className="px-5 pb-10 pt-32 lg:px-10 lg:pb-16 lg:pt-44">
      <div className="mx-auto max-w-[1240px]">
        <p className="label">{eyebrow}</p>
        <h1 className="display mt-4 max-w-[15ch] text-[clamp(38px,9vw,76px)] leading-[1.02]">{title}</h1>
        {intro && (
          <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.85] text-muted lg:text-base">{intro}</p>
        )}
      </div>
    </section>
  )
}
