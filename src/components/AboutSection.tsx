import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { useLanguage } from '../contexts/LanguageContext'

const FEATURES = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3C8 3 4 6 4 10c0 6 8 12 8 12s8-6 8-12c0-4-4-7-8-7z" />
        <circle cx="12" cy="10" r="2.5" strokeWidth={1.8} />
      </svg>
    ),
    color: '#E2293F',
    bg: 'rgba(226,41,63,0.08)',
    border: 'rgba(226,41,63,0.15)',
    titleKey: 'why.f1.title',
    descKey: 'why.f1.desc',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
    color: '#F3B404',
    bg: 'rgba(243,180,4,0.08)',
    border: 'rgba(243,180,4,0.15)',
    titleKey: 'why.f2.title',
    descKey: 'why.f2.desc',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    color: '#41C485',
    bg: 'rgba(65,196,133,0.08)',
    border: 'rgba(65,196,133,0.15)',
    titleKey: 'why.f3.title',
    descKey: 'why.f3.desc',
  },
]

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="why" className="py-24 lg:py-32 bg-charcoal-800 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none dot-grid-bg opacity-50" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(226,41,63,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <ScrollReveal className="text-center mb-16">
          <span className="section-subtitle">{t('why.badge')}</span>
          <h2 className="section-title mb-4" style={{ whiteSpace: 'pre-line' }}>
            {t('why.title')}
          </h2>
          <p className="text-white/45 text-base max-w-xl mx-auto leading-relaxed font-light">
            {t('why.subtitle')}
          </p>
        </ScrollReveal>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FEATURES.map((f, i) => (
            <ScrollReveal key={f.titleKey} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl p-8 h-full transition-all duration-300 group"
                style={{
                  background: '#252424',
                  border: `1px solid ${f.border}`,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 48px ${f.bg.replace('0.08', '0.12')}`
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
                }}
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: f.bg, color: f.color, border: `1px solid ${f.border}` }}
                >
                  {f.icon}
                </div>

                {/* Text */}
                <h3 className="text-white font-bold text-lg mb-3 leading-snug">
                  {t(f.titleKey)}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed font-light">
                  {t(f.descKey)}
                </p>

                {/* Bottom accent line */}
                <div
                  className="mt-8 h-0.5 w-10 rounded-full transition-all duration-500 group-hover:w-full"
                  style={{ background: f.color, opacity: 0.4 }}
                />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom stat row */}
        <ScrollReveal delay={0.4} className="mt-16 pt-12 border-t border-white/6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '15+',   label: t('why.stat.years') },
              { num: '4.7★',  label: t('why.stat.rating') },
              { num: '1.8K+', label: t('why.stat.reviews') },
              { num: '104',   label: t('why.stat.menu') },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className="text-3xl font-bold text-white mb-1">{num}</div>
                <div className="text-white/40 text-xs font-medium tracking-wide uppercase">{label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  )
}
