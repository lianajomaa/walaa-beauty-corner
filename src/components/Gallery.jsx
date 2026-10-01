import { useMemo, useState } from 'react'
import Photo from './Photo'

const tiles = [
  { key: 'gallery-1', alt: 'Glossy pink almond gel manicure', category: 'nails', span: 'lg:col-span-5', height: 'h-[240px] lg:h-[420px]', from: 'from-[#332B1D]', to: 'to-[#11100F]' },
  { key: 'gallery-2', alt: 'Dramatic lash extensions, close up', category: 'lashes', span: 'lg:col-span-7', height: 'h-[240px] lg:h-[420px]', from: 'from-[#3B3424]', to: 'to-[#11100F]' },
  { key: 'gallery-9', alt: 'Lash extensions with brow styling', category: 'lashes', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#2A2519]', to: 'to-[#11100F]' },
  { key: 'gallery-4', alt: 'Glossy blue-grey almond gel manicure', category: 'nails', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#362F20]', to: 'to-[#11100F]' },
  { key: 'gallery-5', alt: 'Soft glam eye makeup look', category: 'makeup', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#302A1C]', to: 'to-[#11100F]' },
  { key: 'gallery-6', alt: 'Classic French pedicure', category: 'nails', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#332B1D]', to: 'to-[#11100F]' },
  { key: 'gallery-7', alt: 'Matching pink manicure and pedicure', category: 'nails', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#3B3424]', to: 'to-[#11100F]' },
  { key: 'gallery-8', alt: 'Classic French pedicure, close up', category: 'nails', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#2A2519]', to: 'to-[#11100F]' },
  { key: 'gallery-10', alt: 'Classic French manicure', category: 'nails', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#332B1D]', to: 'to-[#11100F]' },
  { key: 'gallery-11', alt: 'French pedicure in sandals', category: 'nails', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#3B3424]', to: 'to-[#11100F]' },
  { key: 'gallery-12', alt: 'Lash extensions close up with floral styling', category: 'lashes', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#2A2519]', to: 'to-[#11100F]' },
  { key: 'gallery-13', alt: 'Dramatic lash extensions with rhinestone styling', category: 'lashes', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#362F20]', to: 'to-[#11100F]' },
  { key: 'gallery-14', alt: 'Full glam makeup look with florals', category: 'makeup', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#302A1C]', to: 'to-[#11100F]' },
  { key: 'gallery-15', alt: 'Bridal-style makeup with hijab', category: 'makeup', span: 'lg:col-span-4', height: 'h-[220px] lg:h-[340px]', from: 'from-[#332B1D]', to: 'to-[#11100F]' },
]

const filters = [
  { id: 'all', label: 'All' },
  { id: 'nails', label: 'Nails' },
  { id: 'lashes', label: 'Lashes' },
  { id: 'makeup', label: 'Makeup' },
]

export default function Gallery({ limit, showFilters = false }) {
  const [active, setActive] = useState('all')

  const filtered = useMemo(
    () => (active === 'all' ? tiles : tiles.filter((t) => t.category === active)),
    [active],
  )
  const shown = limit ? filtered.slice(0, limit) : filtered

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active === f.id}
              onClick={() => setActive(f.id)}
              className={`min-h-[42px] shrink-0 rounded-full border px-5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                active === f.id
                  ? 'border-ink bg-ink text-cream'
                  : 'border-ink/20 text-muted hover:border-ink/50 hover:text-ink'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-12">
        {shown.map((t, i) => (
          <Photo
            key={t.key}
            src={`/images/${t.key}.webp`}
            alt={t.alt}
            label="Photo coming soon"
            zoom
            placeholderClass={`${t.from} ${t.to}`}
            className={`rounded-sm ${t.height} ${t.span} ${
              i === shown.length - 1 && shown.length % 2 !== 0 ? 'col-span-2 lg:col-span-4' : ''
            }`}
          />
        ))}
        {shown.length === 0 && (
          <p className="col-span-2 py-10 text-center text-[13.5px] text-muted lg:col-span-12">
            Nothing in this category yet — check back soon or see everything on Instagram.
          </p>
        )}
      </div>
    </div>
  )
}
