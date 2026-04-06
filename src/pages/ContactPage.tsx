import { useLanguage } from '../contexts/LanguageContext'
import PageTransition from '../components/PageTransition'
import { googleConfig } from '../config/env'

const MAPS_EMBED = `https://www.google.com/maps/embed/v1/place?q=place_id:${googleConfig.placeId}&key=${googleConfig.mapsApiKey}`

const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=Ali+Baba+Kebapcisi&destination_place_id=${googleConfig.placeId}`

const SOCIALS = [
  {
    name: 'Instagram',
    handle: '@alibabakarakoy',
    href: 'https://www.instagram.com/alibabakarakoy/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: 'TripAdvisor',
    handle: 'Ali Baba Kebapçısı',
    href: 'https://tripadvisor.com',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.187H0l1.5 1.543a5.378 5.378 0 0 0-.756 2.763c0 2.981 2.437 5.4 5.44 5.4 1.524 0 2.9-.62 3.898-1.62L12 16.27l1.918-1.702a5.448 5.448 0 0 0 3.898 1.62c3.003 0 5.44-2.419 5.44-5.4 0-.994-.28-1.929-.756-2.763L24 6.482h-4.362c-2.307-1.403-4.974-2.187-7.632-2.187zM6.185 9.15a3.48 3.48 0 0 1 3.491 3.47 3.48 3.48 0 0 1-3.49 3.469A3.48 3.48 0 0 1 2.694 12.62a3.48 3.48 0 0 1 3.491-3.47zm11.635 0a3.48 3.48 0 0 1 3.491 3.47 3.48 3.48 0 0 1-3.49 3.469 3.48 3.48 0 0 1-3.492-3.47 3.48 3.48 0 0 1 3.491-3.469zM6.185 10.85a1.77 1.77 0 0 0-1.775 1.77 1.77 1.77 0 0 0 1.775 1.771 1.77 1.77 0 0 0 1.776-1.77 1.77 1.77 0 0 0-1.776-1.771zm11.635 0a1.77 1.77 0 0 0-1.775 1.77 1.77 1.77 0 0 0 1.775 1.771 1.77 1.77 0 0 0 1.776-1.77 1.77 1.77 0 0 0-1.776-1.771z" />
      </svg>
    ),
  },
  {
    name: 'Google Maps',
    handle: 'Find us on Maps',
    href: DIRECTIONS_URL,
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
  },
]

export default function ContactPage() {
  const { t } = useLanguage()

  return (
    <PageTransition>
      <div className="min-h-screen bg-charcoal pt-20">

        {/* ── Full-width map (hero replacement) ── */}
        <div className="relative w-full" style={{ height: '55vh', minHeight: 320 }}>
          <iframe
            src={MAPS_EMBED}
            className="absolute inset-0 w-full h-full"
            style={{ filter: 'invert(92%) hue-rotate(175deg) saturate(0.75) brightness(0.85)' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ali Baba Kebapçısı location in Karaköy, Istanbul"
            allowFullScreen
          />
          {/* Logo overlay */}
          <div className="absolute bottom-6 left-6 bg-charcoal/90 backdrop-blur-sm px-5 py-4 border border-cream/10 z-10">
            <div className="flex items-center gap-2">
              <span className="text-xl">🔥</span>
              <div>
                <div className="font-serif text-sm text-cream">Ali Baba Kebapçısı</div>
                <div className="text-terracotta text-[9px] tracking-[0.3em] uppercase">Karaköy, Istanbul</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Info Section ── */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">

            {/* Address */}
            <div className="border border-cream/10 p-7 hover:border-terracotta/30 transition-colors">
              <div className="w-10 h-10 bg-terracotta/15 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase font-medium mb-3">{t('map.address.label')}</div>
              <address className="text-cream/70 text-sm leading-relaxed not-italic font-light">
                {t('map.address')}
              </address>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-terracotta text-xs tracking-wide mt-4 hover:text-terracotta-light transition-colors"
              >
                {t('map.directions')}
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

            {/* Hours */}
            <div className="border border-cream/10 p-7 hover:border-terracotta/30 transition-colors">
              <div className="w-10 h-10 bg-terracotta/15 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase font-medium mb-3">{t('map.hours.label')}</div>
              <p className="text-cream/70 text-sm font-light">{t('map.hours')}</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs">{t('contact.status.open')}</span>
              </div>
            </div>

            {/* Phone */}
            <div className="border border-cream/10 p-7 hover:border-terracotta/30 transition-colors">
              <div className="w-10 h-10 bg-terracotta/15 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase font-medium mb-3">{t('map.phone.label')}</div>
              <a
                href="tel:+902122506061"
                className="text-cream/70 hover:text-cream text-sm font-light transition-colors"
              >
                {t('map.phone')}
              </a>
              <p className="text-cream/30 text-xs mt-2">{t('contact.phone.note')}</p>
            </div>
          </div>

          {/* Social media */}
          <div className="border-t border-cream/10 pt-12">
            <div className="text-center mb-10">
              <span className="section-subtitle">{t('contact.social.badge')}</span>
              <h2 className="font-serif text-3xl text-cream">{t('contact.social.title')}</h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {SOCIALS.map(s => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 border border-cream/10 hover:border-terracotta/40 text-cream/60 hover:text-cream group transition-all duration-200"
                >
                  <div className="text-terracotta group-hover:scale-110 transition-transform duration-200">
                    {s.icon}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{s.name}</div>
                    <div className="text-xs text-cream/35 mt-0.5">{s.handle}</div>
                  </div>
                  <svg className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </section>

      </div>
    </PageTransition>
  )
}
