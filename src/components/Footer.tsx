import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { googleConfig } from '../config/env'

const QUICK_LINKS = [
  { key: 'nav.home',    to: '/' },
  { key: 'nav.menu',   to: '/menu' },
  { key: 'nav.story',  to: '/story' },
  { key: 'nav.gallery',to: '/gallery' },
  { key: 'nav.contact',to: '/contact' },
]

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/alibabakarakoy/',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: 'TripAdvisor',
    href: 'https://www.tripadvisor.com/Restaurant_Review-g293974-d26681841-Reviews-Ali_Baba_Kebap_Karakoy-Istanbul.html',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.006 4.295c-2.67 0-5.34.575-7.65 1.784L2 6.587l1.52 1.525a4.975 4.975 0 0 0-.57 2.35c0 2.743 2.195 4.97 4.9 4.97 1.317 0 2.51-.52 3.405-1.372l.75.734.75-.734a4.855 4.855 0 0 0 3.405 1.372c2.706 0 4.9-2.227 4.9-4.97a4.975 4.975 0 0 0-.57-2.35L22 6.587l-2.356-.508c-2.31-1.21-4.978-1.784-7.638-1.784zm-4.17 4.85c1.46 0 2.64 1.2 2.64 2.68 0 1.48-1.18 2.68-2.64 2.68s-2.64-1.2-2.64-2.68c0-1.48 1.18-2.68 2.64-2.68zm8.34 0c1.46 0 2.64 1.2 2.64 2.68 0 1.48-1.18 2.68-2.64 2.68s-2.64-1.2-2.64-2.68c0-1.48 1.18-2.68 2.64-2.68zm-8.34 1.07a1.61 1.61 0 1 0 0 3.22 1.61 1.61 0 0 0 0-3.22zm8.34 0a1.61 1.61 0 1 0 0 3.22 1.61 1.61 0 0 0 0-3.22z" />
      </svg>
    ),
  },
  {
    label: 'Google Maps',
    href: `https://www.google.com/maps/dir/?api=1&destination=Ali+Baba+Kebapcisi&destination_place_id=${googleConfig.placeId}`,
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-charcoal-800 border-t border-white/6">
      {/* Top accent line — gradient */}
      <div
        className="h-px w-full"
        style={{ background: 'linear-gradient(to right, transparent, rgba(226,41,63,0.4), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* ── Brand ── */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div
                className="w-11 h-11 rounded-xl overflow-hidden border border-white/10 shadow-lg flex-shrink-0"
                style={{ boxShadow: '0 0 20px rgba(226,41,63,0.2)' }}
              >
                <img
                  src="/images/logo-sign.jpg"
                  alt="Ali Baba Kebap"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="leading-none">
                <div className="font-bold text-lg text-white tracking-wide">Ali Baba</div>
                <div className="text-terracotta text-[11px] tracking-[0.3em] uppercase font-semibold mt-0.5">
                  Kebapçısı
                </div>
              </div>
            </Link>

            <p className="text-white/30 text-sm leading-relaxed mb-1.5 font-light">
              {t('footer.tagline')}
            </p>
            <p className="text-white/30 text-sm font-light">{t('footer.hours')}</p>

            {/* Social icons */}
            <div className="flex gap-2 mt-6">
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-white/10 hover:border-terracotta/50 text-white/35
                             hover:text-terracotta flex items-center justify-center rounded-lg
                             transition-all duration-200 hover:bg-terracotta/8"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h4 className="font-bold text-white text-sm mb-5 tracking-wide">{t('footer.links')}</h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map(link => (
                <li key={link.key}>
                  <Link
                    to={link.to}
                    className="text-white/35 hover:text-white text-sm transition-colors duration-200 font-light flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-terracotta opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h4 className="font-bold text-white text-sm mb-5 tracking-wide">{t('footer.contact')}</h4>
            <div className="space-y-3">
              <address className="text-white/35 text-sm leading-relaxed not-italic font-light">
                {t('map.address')}
              </address>
              <a
                href="tel:+902122506061"
                className="text-white/35 hover:text-terracotta text-sm transition-colors duration-200 font-light flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {t('map.phone')}
              </a>
              <a
                href="mailto:info@alibabakebapci.com"
                className="text-white/35 hover:text-terracotta text-sm transition-colors duration-200 font-light flex items-center gap-2"
              >
                <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@alibabakebapci.com
              </a>
            </div>

            {/* Hours */}
            <div className="mt-5 p-3.5 rounded-xl border border-white/6 bg-charcoal inline-flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse flex-shrink-0" />
              <div>
                <div className="text-brand-green text-xs font-semibold">Şu An Açık</div>
                <div className="text-white/30 text-xs mt-0.5">Her gün 09:00 – 02:00</div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/6 mt-12 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/20 text-xs">{t('footer.rights')}</p>
          <p className="text-white/15 text-xs">Karaköy, Beyoğlu — Istanbul</p>
        </div>
      </div>

      {/* Mobile bottom spacer */}
      <div className="h-16 md:hidden" />
    </footer>
  )
}
