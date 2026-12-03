import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

// Layout wraps every page: navbar on top, footer at the bottom.
// <Outlet /> is the "hole" where React Router puts the current page.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Lets keyboard users jump past the navbar. Hidden until focused. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
