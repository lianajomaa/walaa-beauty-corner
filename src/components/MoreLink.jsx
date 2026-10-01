import { Link } from 'react-router-dom'

export default function MoreLink({ to, children, dark = false }) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-[46px] items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] ${
        dark ? 'text-cream' : 'text-ink'
      }`}
    >
      {children}
      <span className="block h-px w-8 bg-sand transition-all duration-300 group-hover:w-12" />
    </Link>
  )
}
