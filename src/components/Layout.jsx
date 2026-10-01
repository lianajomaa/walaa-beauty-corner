import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import CursorDot from './CursorDot'
import WhatsAppFloat from './WhatsAppFloat'

export default function Layout() {
  return (
    <>
      <div aria-hidden="true" className="grain-overlay" />
      <CursorDot />
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
