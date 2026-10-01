export default function SectionHead({ eyebrow, title, aside }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="label">{eyebrow}</p>
        <h2 className="display mt-4 max-w-[16ch] text-[clamp(30px,7.6vw,56px)] leading-[1.08]">
          {title}
        </h2>
      </div>
      {aside && <p className="max-w-[34ch] text-[14.5px] leading-[1.9] text-muted">{aside}</p>}
    </div>
  )
}
