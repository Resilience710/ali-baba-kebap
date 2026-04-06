import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import ScrollReveal from './ScrollReveal'

// ── Preview images — 6 handpicked for quality & visual variety ───────────────
// Only these render on the landing page. Full album lives at /gallery.
const PREVIEW_IMAGES = [
  { id: 1, src: '/images/meze.jpg',           alt: 'Taze meze seçkisi — günlük hazırlanan mezeler' },
  { id: 2, src: '/images/exterior-night.jpg', alt: 'Ali Baba Kebap — gece Karaköy cephesi' },
  { id: 3, src: '/images/içli-köfte.jpg',     alt: 'İçli köfte — geleneksel Türk tarifi' },
  { id: 4, src: '/images/dining-interior.jpg',alt: 'Ali Baba Kebapçısı iç mekan — yeşil duvar ve kadife koltuklar' },
  { id: 5, src: '/images/awning-lights.jpg',  alt: 'Ali Baba Kebap — yeşil tente ve peri ışıkları' },
  { id: 6, src: '/images/table-setting.jpg',  alt: 'Ali Baba Kebapçısı — özenle hazırlanmış sofra' },
]

export default function PhotoGallery() {
  const { t, language } = useLanguage()

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <ScrollReveal className="text-center mb-14">
          <span className="section-subtitle">{t('gallery.badge')}</span>
          <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
            {t('gallery.title')}
          </h2>
          <div className="section-divider" />
        </ScrollReveal>

        {/* ── Preview grid — 3×2 desktop / 2×3 mobile ─────────────────────────
            FIX: tiles are NOT wrapped individually in ScrollReveal.
            Wrapping each tile in a motion.div (opacity:0) made the grid render
            as a dark void — tiles had height (from aspect-square) but were
            invisible because their individual inView hadn't fired yet.
            Now the whole grid fades in together as one ScrollReveal unit,
            and images use absolute inset-0 (the only bulletproof fill pattern
            when the tile height is defined via aspect-ratio on the parent).
        ──────────────────────────────────────────────────────────────────── */}
        <ScrollReveal delay={0.15}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
            {PREVIEW_IMAGES.map((image) => (
              <Link
                key={image.id}
                to="/gallery"
                className="relative block w-full overflow-hidden group"
                style={{ aspectRatio: '1 / 1' }}
                aria-label={image.alt}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  onLoad={e => (e.target as HTMLImageElement).classList.add('loaded')}
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/45 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                    <div className="w-10 h-10 border border-cream/70 flex items-center justify-center">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>

        {/* ── CTA ── */}
        <ScrollReveal delay={0.25} className="text-center mt-10">
          <Link to="/gallery" className="btn-outline inline-flex items-center gap-3">
            {language === 'tr' ? 'Tüm Galeriyi Gör' : 'View Full Gallery'}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </ScrollReveal>

      </div>
    </section>
  )
}
