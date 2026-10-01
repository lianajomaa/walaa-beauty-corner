import { Link } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta({ title: 'Page not found | Walaa Beauty Corner' })

  return (
    <section className="flex min-h-[70svh] items-center px-5 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        <p className="label">404</p>
        <h1 className="display mt-4 text-[clamp(34px,8vw,64px)] leading-[1.05]">
          That page doesn't exist.
        </h1>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-[46px] items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em]"
        >
          Back to home
          <span className="block h-px w-8 bg-sand" />
        </Link>
      </div>
    </section>
  )
}
