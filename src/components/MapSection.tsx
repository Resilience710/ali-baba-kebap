import { useLanguage } from '../contexts/LanguageContext'
import { googleConfig } from '../config/env'
import ScrollReveal from './ScrollReveal'

const MAPS_EMBED = `https://www.google.com/maps/embed/v1/place?q=place_id:${googleConfig.placeId}&key=${googleConfig.mapsApiKey}`
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=Ali+Baba+Kebapcisi&destination_place_id=${googleConfig.placeId}`

export default function MapSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-24 lg:py-32 bg-charcoal-800 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid-bg opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal className="text-center mb-14">
          <span className="section-subtitle">{t('map.badge')}</span>
          <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>{t('map.title')}</h2>
          <div className="section-divider" />
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">

          {/* ── Map embed ── */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div
              className="relative w-full overflow-hidden rounded-2xl border border-white/6"
              style={{ aspectRatio: '16/9', boxShadow: '0 8px 40px rgba(0,0,0,0.4)' }}
            >
              <iframe
                src={MAPS_EMBED}
                className="absolute inset-0 w-full h-full"
                style={{ filter: 'invert(92%) hue-rotate(175deg) saturate(0.8) brightness(0.85)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ali Baba Kebapçısı location in Karaköy, Istanbul"
                allowFullScreen
              />
            </div>
          </ScrollReveal>

          {/* ── Info panel ── */}
          <ScrollReveal direction="right">
            <div
              className="flex flex-col gap-0 rounded-2xl border border-white/6 bg-charcoal overflow-hidden h-full"
              style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.3)' }}
            >
              {[
                {
                  label: t('map.address.label'),
                  content: (
                    <address className="text-white/60 text-sm leading-relaxed not-italic font-light">
                      {t('map.address')}
                    </address>
                  ),
                },
                {
                  label: t('map.hours.label'),
                  content: (
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse flex-shrink-0" />
                      <p className="text-white/60 text-sm font-light">{t('map.hours')}</p>
                    </div>
                  ),
                },
                {
                  label: t('map.phone.label'),
                  content: (
                    <a
                      href={`tel:${t('map.phone').replace(/\s/g, '')}`}
                      className="text-white/60 hover:text-terracotta text-sm font-light transition-colors duration-200 flex items-center gap-2"
                    >
                      <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {t('map.phone')}
                    </a>
                  ),
                },
              ].map(({ label, content }, i, arr) => (
                <div
                  key={label}
                  className={`p-6 ${i < arr.length - 1 ? 'border-b border-white/6' : ''}`}
                >
                  <div className="text-terracotta text-[10px] tracking-[0.35em] uppercase font-semibold mb-2.5">
                    {label}
                  </div>
                  {content}
                </div>
              ))}

              {/* CTA */}
              <div className="p-6 mt-auto">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center justify-center gap-2 w-full"
                >
                  {t('map.directions')}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  )
}
