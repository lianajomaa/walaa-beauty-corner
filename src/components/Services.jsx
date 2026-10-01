import { useState } from 'react'
import { serviceGroups } from '../data/services'

export default function Services() {
  const [active, setActive] = useState(serviceGroups[0].id)
  const group = serviceGroups.find((g) => g.id === active)

  return (
    <section id="services" className="scroll-mt-20 px-5 pb-16 lg:px-10 lg:pb-20">
      <div className="mx-auto max-w-[1240px]">
        <div
          role="tablist"
          aria-label="Service categories"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {serviceGroups.map((g) => (
            <button
              key={g.id}
              role="tab"
              type="button"
              aria-selected={active === g.id}
              onClick={() => setActive(g.id)}
              className={`min-h-[42px] shrink-0 rounded-full border px-5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                active === g.id
                  ? 'border-ink bg-ink text-cream'
                  : 'border-ink/20 text-muted hover:border-ink/50 hover:text-ink'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-8 border-t border-line lg:mt-10">
          {group.items.map((item, i) => (
            <div
              key={item.name}
              className="group grid grid-cols-[34px_1fr_auto] items-center gap-3 border-b border-line py-5 lg:grid-cols-[64px_1fr_auto] lg:gap-6 lg:py-6"
            >
              <span className="text-[11px] tracking-[0.14em] text-gold-deep">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="display text-[21px] leading-tight lg:text-[27px]">{item.name}</h3>
                <p className="mt-1 text-[12.5px] text-muted lg:text-[13px]">{item.note}</p>
              </div>
              <span className="display whitespace-nowrap text-[21px] text-gold-deep lg:text-[26px]">
                ${item.price}
              </span>
            </div>
          ))}

          {group.footnote && (
            <p className="mt-5 text-[12.5px] leading-[1.9] text-muted">{group.footnote}</p>
          )}
        </div>
      </div>
    </section>
  )
}
