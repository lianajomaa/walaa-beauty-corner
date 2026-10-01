import { Link } from 'react-router-dom'
import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-ink px-5 pb-8 pt-16 text-cream lg:px-10 lg:pt-20">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 text-[13.5px] leading-[2] text-muted-dark lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <span className="display block text-[24px] uppercase tracking-[0.16em] text-cream">Walaa</span>
            <span className="mt-1.5 block text-[7.5px] font-medium uppercase tracking-[0.4em] text-sand">
              Beauty Corner
            </span>
            <p className="mt-4 max-w-[30ch]">
              Nails, lashes and makeup in Tyre. Booking through WhatsApp.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-[9.5px] font-medium uppercase tracking-[0.24em] text-sand">Pages</h3>
            <ul>
              {site.nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-[9.5px] font-medium uppercase tracking-[0.24em] text-sand">Contact</h3>
            <p>{site.address}</p>
            <a href={site.phoneHref} className="block transition-colors hover:text-cream">
              {site.phone}
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="block transition-colors hover:text-cream"
            >
              @walaa_beauty_corner
            </a>
          </div>
        </div>

        <p className="mt-12 border-t border-hairline pt-6 text-[10.5px] uppercase tracking-[0.16em] text-muted-dark/60">
          © {new Date().getFullYear()} {site.name} · Tyre, Lebanon
        </p>
      </div>
    </footer>
  )
}
