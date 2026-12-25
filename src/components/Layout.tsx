import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { NAME, NAV_ITEMS } from '../content'
import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    const page =
      pathname === '/privacy' ? 'Privacy' : NAV_ITEMS.find((item) => item.to === pathname && item.to !== '/')?.label
    document.title = page ? `${page} - ${NAME}` : `${NAME} - Computer Engineering student`
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      {/* un bottone e non un link "#main": l'hash è usato dal router */}
      <button type="button" className="skip-link" onClick={() => main.current?.focus()}>
        Skip to content
      </button>
      <Header />
      <main id="main" ref={main} tabIndex={-1} className="wrap">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
