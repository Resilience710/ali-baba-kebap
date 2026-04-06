import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import ScrollReveal from './ScrollReveal'
import { googleConfig } from '../config/env'

// ── Quick action cards below the main CTA ─────────────────────────────────
const ACTIONS = [
  {
    key: 'whatsapp',
    href: 'https://wa.me/902122506061?text=Merhaba%2C%20Ali%20Baba%20Kebap%C3%A7%C4%B1s%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785a9.76 9.76 0 0 1-4.97-1.365l-.356-.212-3.693.969.986-3.602-.232-.37A9.72 9.72 0 0 1 2.243 12C2.243 6.614 6.614 2.243 12 2.243c2.61 0 5.06 1.017 6.903 2.862A9.67 9.67 0 0 1 21.757 12c-.002 5.386-4.373 9.757-9.707 9.785zM12.05 0C5.438 0 .103 5.335.1 11.95a11.88 11.88 0 0 0 1.6 5.965L0 24l6.256-1.64a11.94 11.94 0 0 0 5.79 1.476h.005C18.66 23.835 24 18.5 24.002 11.885 24.004 5.332 18.67 0 12.05 0z" />
      </svg>
    ),
    color: '#25D366',
    shadowColor: 'rgba(37,211,102,0.2)',
  },
  {
    key: 'instagram',
    href: 'https://www.instagram.com/alibabakarakoy/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    color: '#E1306C',
    shadowColor: 'rgba(225,48,108,0.2)',
  },
  {
    key: 'directions',
    href: `https://www.google.com/maps/dir/?api=1&destination=Ali+Baba+Kebapcisi&destination_place_id=${googleConfig.placeId}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
      </svg>
    ),
    color: '#4285F4',
    shadowColor: 'rgba(66,133,244,0.2)',
  },
]

export default function CTASection() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden">

      {/* ── Main CTA band ─── */}
      <div className="relative py-24 lg:py-32 overflow-hidden" style={{ background: '#E2293F' }}>
        {/* Decorative shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-15"
            style={{ background: 'rgba(255,255,255,0.3)' }}
          />
          <div
            className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'rgba(255,255,255,0.3)' }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] opacity-10"
            style={{ background: 'radial-gradient(ellipse, rgba(255,255,255,0.5) 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 text-xs font-semibold text-white tracking-widest uppercase mb-8">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                {t('cta.badge')}
              </span>

              <h2 className="font-bold text-white leading-tight mb-6"
                  style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
                {t('cta.title.line1')}
                <br />
                <span className="text-white/85">{t('cta.title.line2')}</span>
              </h2>

              <p className="text-white/70 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10 font-light">
                {t('cta.subtitle')}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/menu"
                  className="flex items-center gap-2.5 bg-white text-terracotta font-bold px-8 py-4 rounded-xl
                             hover:bg-cream transition-all duration-300 text-sm shadow-xl shadow-black/20
                             hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  {t('cta.cta.menu')}
                </Link>
                <Link
                  to="/reservations"
                  className="flex items-center gap-2.5 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-xl
                             hover:border-white/70 hover:bg-white/10 transition-all duration-300 text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {t('cta.cta.reserve')}
                </Link>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>

      {/* ── Quick action cards ─── */}
      <div className="bg-charcoal-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ACTIONS.map((action, i) => (
              <ScrollReveal key={action.key} delay={i * 0.1}>
                <motion.a
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-4 p-5 rounded-2xl border border-white/6 bg-charcoal
                             group transition-all duration-300"
                  style={{ '--action-color': action.color } as React.CSSProperties}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.borderColor = action.color + '40'
                    el.style.boxShadow = `0 8px 32px ${action.shadowColor}`
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.borderColor = 'rgba(255,255,255,0.06)'
                    el.style.boxShadow = 'none'
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white transition-transform duration-300 group-hover:scale-110"
                    style={{ background: action.color + '20', color: action.color }}
                  >
                    {action.icon}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">
                      {t(`cta.action.${action.key}`)}
                    </div>
                    <div className="text-white/40 text-xs mt-0.5">
                      {t(`cta.action.${action.key}.sub`)}
                    </div>
                  </div>
                  <svg
                    className="w-4 h-4 text-white/20 group-hover:text-white/50 ml-auto transition-colors duration-300"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}
