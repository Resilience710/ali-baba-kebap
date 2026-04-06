import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const NAV_LINKS = [
  { key: 'nav.home',    href: '/' },
  { key: 'nav.menu',   href: '/menu' },
  { key: 'nav.story',  href: '/story' },
  { key: 'nav.gallery',href: '/gallery' },
  { key: 'nav.contact',href: '/contact' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled]     = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { language, toggleLanguage, t } = useLanguage()
  const location                        = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setIsMobileOpen(false) }, [location])

  const scrolled = isScrolled || isMobileOpen

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
            <div
              className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 shadow-lg"
              style={{ boxShadow: '0 0 16px rgba(226,41,63,0.25)' }}
            >
              <img
                src="/images/logo-sign.jpg"
                alt="Ali Baba Kebap"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="leading-none hidden sm:block">
              <div className="font-bold text-base text-white tracking-wide">Ali Baba</div>
              <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase font-medium">Kebap</div>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            {NAV_LINKS.map(link => {
              const isActive = location.pathname === link.href
              return (
                <Link
                  key={link.key}
                  to={link.href}
                  className={`relative text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-white/55 hover:text-white/90'
                  }`}
                >
                  {t(link.key)}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-terracotta rounded-full" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* ── Actions ── */}
          <div className="flex items-center gap-3">

            {/* Phone — xl only */}
            <a
              href="tel:+902122506061"
              className="hidden xl:flex items-center gap-2 text-white/45 hover:text-white/80 transition-colors duration-200"
              aria-label="Bizi arayın"
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-xs">0212 250 60 61</span>
            </a>

            {/* Language toggle */}
            <button
              onClick={toggleLanguage}
              className="text-xs font-semibold tracking-widest text-white/55 hover:text-white border border-white/15 hover:border-white/35 px-3 py-1.5 rounded-lg transition-all duration-200"
              aria-label={`Switch to ${language === 'en' ? 'Turkish' : 'English'}`}
            >
              {language === 'en' ? 'TR' : 'EN'}
            </button>

            {/* Primary CTA */}
            <Link
              to="/reservations"
              className="hidden sm:flex items-center gap-2 bg-terracotta hover:bg-terracotta-light text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-terracotta/25 hover:shadow-terracotta/40 hover:-translate-y-0.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {t('nav.book')}
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden flex flex-col gap-[5px] p-2.5 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Toggle navigation"
            >
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 origin-center ${isMobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${isMobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-white transition-all duration-300 origin-center ${isMobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMobileOpen ? 'max-h-[36rem] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="border-t border-white/8 py-6 space-y-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.key}
                to={link.href}
                className={`block py-3 px-3 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname === link.href
                    ? 'text-white bg-white/5'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="pt-5 space-y-3">
              <Link to="/reservations" className="btn-primary block text-center">
                {t('nav.book')}
              </Link>
              <div className="flex gap-3">
                <a
                  href="tel:+902122506061"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-white/10 hover:border-white/25 text-white/50 hover:text-white text-xs rounded-xl transition-all duration-200"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  0212 250 60 61
                </a>
                <a
                  href="https://www.instagram.com/alibabakarakoy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 border border-white/10 hover:border-pink-400/40 text-white/50 hover:text-pink-400 text-xs rounded-xl transition-all duration-200"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
