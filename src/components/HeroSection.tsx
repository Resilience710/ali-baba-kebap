import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

// ── Animation variants ──────────────────────────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 28 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: EASE },
})

const fadeLeft = (delay = 0) => ({
  initial:    { opacity: 0, x: 40 },
  animate:    { opacity: 1, x: 0 },
  transition: { duration: 0.85, delay, ease: EASE },
})

// ── Star rating ─────────────────────────────────────────────────────────────
function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-charcoal dot-grid-bg">

      {/* ── Background effects ─────────────────────────────────────────────── */}
      {/* Right-side radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute right-0 top-0 w-[55%] h-full glow-pulse"
          style={{
            background: 'radial-gradient(ellipse at 80% 40%, rgba(226,41,63,0.10) 0%, rgba(226,41,63,0.03) 45%, transparent 70%)',
          }}
        />
        {/* Bottom left subtle light */}
        <div
          className="absolute left-0 bottom-0 w-[40%] h-[50%]"
          style={{
            background: 'radial-gradient(ellipse at 20% 80%, rgba(65,196,133,0.04) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* ── Main content ───────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-28 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 items-center">

          {/* ────────────── LEFT: Text content ────────────── */}
          <div className="order-2 lg:order-1">

            {/* Tag badge */}
            <motion.div {...fadeUp(0.1)} className="mb-8">
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase border"
                style={{
                  background: 'rgba(226,41,63,0.08)',
                  borderColor: 'rgba(226,41,63,0.25)',
                  color: '#E2293F',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
                {t('hero.badge')}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.25)}
              className="text-white font-bold leading-[1.08] mb-6"
              style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.25rem)' }}
            >
              {t('hero.headline.line1')}{' '}
              <span className="text-terracotta">{t('hero.headline.accent')}</span>
              <br />
              {t('hero.headline.line2')}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              {...fadeUp(0.4)}
              className="text-white/55 text-base sm:text-lg leading-relaxed mb-10 max-w-[500px] font-light"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* CTA buttons */}
            <motion.div {...fadeUp(0.55)} className="flex flex-col sm:flex-row gap-4 mb-14">
              <Link to="/menu" className="btn-primary flex items-center justify-center gap-2.5 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                {t('hero.cta.menu')}
              </Link>
              <Link to="/reservations" className="btn-outline flex items-center justify-center gap-2.5 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {t('hero.cta.book')}
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div {...fadeUp(0.7)} className="flex gap-8 pt-8 border-t border-white/8">
              {[
                { num: '15+',   label: t('hero.stat.years') },
                { num: '4.7',   label: t('hero.stat.rating') },
                { num: '1.8K+', label: t('hero.stat.reviews') },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="text-2xl sm:text-3xl font-bold text-white leading-none mb-1">{num}</div>
                  <div className="text-white/40 text-xs font-medium tracking-wide">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ────────────── RIGHT: Food image ────────────── */}
          <motion.div
            {...fadeLeft(0.3)}
            className="order-1 lg:order-2 relative flex items-center justify-center"
          >
            {/* Outer glow ring */}
            <div
              className="absolute inset-4 rounded-full opacity-30"
              style={{
                background: 'radial-gradient(circle, rgba(226,41,63,0.6) 0%, transparent 70%)',
                filter: 'blur(40px)',
              }}
            />

            {/* Main image — circular crop */}
            <div
              className="relative w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] lg:w-[440px] lg:h-[440px] xl:w-[500px] xl:h-[500px] rounded-full overflow-hidden border-2 border-white/8 shadow-2xl animate-float"
              style={{ boxShadow: '0 0 80px rgba(226,41,63,0.18), 0 32px 64px rgba(0,0,0,0.5)' }}
            >
              <img
                src="/images/kebap.jpg"
                alt="Ali Baba Kebap — Ateşte pişirilmiş kebap lezzetleri"
                className="w-full h-full object-cover scale-110"
                loading="eager"
              />
              {/* Inner gradient overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
            </div>

            {/* Floating badge — Rating ── */}
            <motion.div
              initial={{ opacity: 0, x: -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="absolute top-6 left-0 sm:-left-6 glass-card rounded-2xl px-5 py-4 shadow-xl border border-white/8"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <StarRow count={5} />
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-white font-bold text-xl leading-none">4.7</span>
                <span className="text-white/40 text-xs">/ 5.0</span>
              </div>
              <div className="text-white/40 text-[11px] mt-0.5">1.800+ Google Yorum</div>
            </motion.div>

            {/* Floating badge — Visit Us ── */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 1 }}
              className="absolute bottom-6 right-0 sm:-right-4 rounded-2xl px-5 py-4 shadow-xl"
              style={{ background: '#41C485' }}
            >
              <div className="flex items-center gap-2 mb-1">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-white font-bold text-sm">{t('hero.cta.visit')}</span>
              </div>
              <div className="text-white/80 text-xs font-medium">Karaköy, İstanbul</div>
            </motion.div>

            {/* Floating badge — Location ── */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15 }}
              className="absolute bottom-8 left-0 sm:-left-4 glass-card rounded-2xl px-4 py-3 shadow-xl border border-white/8"
            >
              <div className="text-white/40 text-[10px] uppercase tracking-widest mb-0.5">15+ Yıl</div>
              <div className="text-white font-bold text-lg leading-none">Deneyim</div>
              <div className="text-terracotta text-[11px] font-semibold mt-0.5">Karaköy, İstanbul</div>
            </motion.div>

          </motion.div>

        </div>
      </div>

      {/* ── Scroll cue ─────────────────────────────────────────────────────── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1, delay: 1.8 }}
      >
        <div className="w-px bg-gradient-to-b from-transparent to-terracotta scroll-cue-line" />
        <span className="text-terracotta text-[9px] tracking-[0.4em] uppercase font-semibold">Keşfet</span>
      </motion.div>

    </section>
  )
}
