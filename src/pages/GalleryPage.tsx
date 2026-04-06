import { useState, useCallback } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import PageTransition from '../components/PageTransition'

type GalleryCategory = 'all' | 'grill' | 'meze' | 'atmosphere'

interface GalleryItem {
  id: number
  src: string
  alt: string
  category: Exclude<GalleryCategory, 'all'>
  aspect: 'portrait' | 'landscape' | 'square'
}

const ALL_IMAGES: GalleryItem[] = [
  // ── Grill ──────────────────────────────────────────────────────────────────
  // kebap.jpg         243×174  ratio 1.40 → landscape
  { id: 1, src: '/images/kebap.jpg', alt: 'Adana kebap — lezzetli ızgara', category: 'grill', aspect: 'landscape' },
  // food-full-spread.jpg 243×304 ratio 0.80 → portrait
  { id: 2, src: '/images/food-full-spread.jpg', alt: 'Ocakbaşı karışık tabak — taze ızgaradan', category: 'grill', aspect: 'portrait' },
  // içli-köfte.jpg    1100×1650 ratio 0.67 → portrait
  { id: 3, src: '/images/içli-köfte.jpg', alt: 'İçli köfte — geleneksel Türk tarifi', category: 'grill', aspect: 'portrait' },
  // Balon-ekmek.jpg   243×244  ratio 1.00 → square
  { id: 4, src: '/images/Balon-ekmek.jpg', alt: 'Balon ekmek — taze fırından', category: 'grill', aspect: 'square' },
  // sarı-pide.JPG     243×406  ratio 0.60 → portrait
  { id: 5, src: '/images/sarı-pide.JPG', alt: 'Kaşarlı pide — erimiş kaşar ve taze malzemeler', category: 'grill', aspect: 'portrait' },
  // pide.jpg          1100×1650 ratio 0.67 → portrait
  { id: 6, src: '/images/pide.jpg', alt: 'Taze fırın pide — ahşap fırında pişirilmiş', category: 'grill', aspect: 'portrait' },

  // ── Meze & Yemekler ────────────────────────────────────────────────────────
  // meze.jpg          1400×1180 ratio 1.19 → landscape
  { id: 7, src: '/images/meze.jpg', alt: 'Taze meze seçkisi — günlük hazırlanan mezeler', category: 'meze', aspect: 'landscape' },
  // Salata.jpg        1100×1468 ratio 0.75 → portrait
  { id: 8, src: '/images/Salata.jpg', alt: 'Taze mevsim salatası — restoran spesiyali', category: 'meze', aspect: 'portrait' },
  // Katmer.jpg        243×406   ratio 0.60 → portrait
  { id: 9, src: '/images/Katmer.jpg', alt: 'Katmer — Gaziantep usulü özel tatlı', category: 'meze', aspect: 'portrait' },
  // katmer-2.jpg      243×174   ratio 1.40 → landscape
  { id: 10, src: '/images/katmer-2.jpg', alt: 'Katmer — çıtır hamur ve kaymak', category: 'meze', aspect: 'landscape' },
  // çay.jpg           243×244   ratio 1.00 → square
  { id: 11, src: '/images/çay.jpg', alt: 'Türk çayı — geleneksel lale bardak servisi', category: 'meze', aspect: 'square' },

  // ── Atmosfer ──────────────────────────────────────────────────────────────
  // Gece teras.jpg    243×406   ratio 0.60 → portrait
  { id: 12, src: '/images/Gece%20teras.jpg', alt: 'Ali Baba Kebapçısı — gece terası, sıcak ışıklar', category: 'atmosphere', aspect: 'portrait' },
  // iç-mekan.jpg      243×406   ratio 0.60 → portrait
  { id: 13, src: '/images/iç-mekan.jpg', alt: 'Ali Baba Kebapçısı iç mekan — sıcak atmosfer', category: 'atmosphere', aspect: 'portrait' },
  // Mekan.jpg         243×406   ratio 0.60 → portrait
  { id: 14, src: '/images/Mekan.jpg', alt: 'Ali Baba Kebapçısı — restoran iç görünümü', category: 'atmosphere', aspect: 'portrait' },
  // dining-interior.jpg 750×606 ratio 1.24 → landscape
  { id: 15, src: '/images/dining-interior.jpg', alt: 'Ali Baba Kebapçısı — yeşil duvar ve kadife koltuklar', category: 'atmosphere', aspect: 'landscape' },
  // exterior-night.jpg 1024×827 ratio 1.24 → landscape
  { id: 16, src: '/images/exterior-night.jpg', alt: 'Ali Baba Kebap — gece Karaköy cephesi', category: 'atmosphere', aspect: 'landscape' },
  // awning-lights.jpg  621×1024 ratio 0.61 → portrait
  { id: 17, src: '/images/awning-lights.jpg', alt: 'Ali Baba Kebap — yeşil tente, peri ışıkları', category: 'atmosphere', aspect: 'portrait' },
  // masa.JPG           243×304  ratio 0.80 → portrait
  { id: 18, src: '/images/masa.JPG', alt: 'Ali Baba Kebapçısı — özenle hazırlanmış masa', category: 'atmosphere', aspect: 'portrait' },
  // reservation-hero.jpg 493×360 ratio 1.37 → landscape
  { id: 19, src: '/images/reservation-hero.jpg', alt: 'Ali Baba Kebapçısı — özel geceler ve rezervasyon', category: 'atmosphere', aspect: 'landscape' },
  // logo-sign.jpg      750×606  ratio 1.24 → landscape
  { id: 20, src: '/images/logo-sign.jpg', alt: 'Ali Baba Kebap — Karaköy tabela', category: 'atmosphere', aspect: 'landscape' },
  // table-setting.jpg  750×813  ratio 0.92 → portrait  ★ NEW
  { id: 21, src: '/images/table-setting.jpg', alt: 'Ali Baba Kebapçısı — özenle hazırlanmış sofra', category: 'atmosphere', aspect: 'portrait' },
  // masa 2.jpg         243×406  ratio 0.60 → portrait   ★ NEW
  { id: 22, src: '/images/masa%202.jpg', alt: 'Ali Baba Kebapçısı — masa hazırlığı', category: 'atmosphere', aspect: 'portrait' },
  // masa 3.jpg         243×174  ratio 1.40 → landscape  ★ NEW
  { id: 23, src: '/images/masa%203.jpg', alt: 'Ali Baba Kebapçısı — şık masa servisi', category: 'atmosphere', aspect: 'landscape' },
  // msa 2.jpg          243×174  ratio 1.40 → landscape  ★ NEW
  { id: 24, src: '/images/msa%202.jpg', alt: 'Ali Baba Kebapçısı — restoran atmosferi', category: 'atmosphere', aspect: 'landscape' },

  // ── Grill — new additions ──────────────────────────────────────────────────
  // lahmacun.jpg       243×304  ratio 0.80 → portrait   ★ NEW
  { id: 25, src: '/images/lahmacun.jpg', alt: 'Lahmacun — ince hamur, taze malzeme', category: 'grill', aspect: 'portrait' },
  // lahmacun 2.jpg     243×203  ratio 1.20 → landscape  ★ NEW
  { id: 26, src: '/images/lahmacun%202.jpg', alt: 'Lahmacun — taze fırından çıkmış', category: 'grill', aspect: 'landscape' },
  // lahmacun 3.jpg     243×174  ratio 1.40 → landscape  ★ NEW
  { id: 27, src: '/images/lahmacun%203.jpg', alt: 'Lahmacun — Gaziantep usulü', category: 'grill', aspect: 'landscape' },
  // lahmacun 4.jpg     243×406  ratio 0.60 → portrait   ★ NEW
  { id: 28, src: '/images/lahmacun%204.jpg', alt: 'Lahmacun — ocakbaşı spesiyali', category: 'grill', aspect: 'portrait' },
  // alinazik.jpg       243×174  ratio 1.40 → landscape  ★ NEW
  { id: 29, src: '/images/alinazik.jpg', alt: 'Alinazik kebap — közlenmiş patlıcan ve et', category: 'grill', aspect: 'landscape' },
  // bulgur pilavı.jpg  243×174  ratio 1.40 → landscape  ★ NEW
  { id: 30, src: '/images/bulgur%20pilavı.jpg', alt: 'Bulgur pilavı — ev yapımı yan lezzet', category: 'grill', aspect: 'landscape' },
  // ekmek.jpg          243×174  ratio 1.40 → landscape  ★ NEW
  { id: 31, src: '/images/ekmek.jpg', alt: 'Taze ekmek — fırından yeni çıkmış', category: 'grill', aspect: 'landscape' },
  // pide 2.JPG         243×174  ratio 1.40 → landscape  ★ NEW
  { id: 32, src: '/images/pide%202.JPG', alt: 'Pide — kıymalı taze fırın pide', category: 'grill', aspect: 'landscape' },
  // pide 3.jpg         243×174  ratio 1.40 → landscape  ★ NEW
  { id: 33, src: '/images/pide%203.jpg', alt: 'Pide — ahşap fırında pişirilmiş', category: 'grill', aspect: 'landscape' },
  // yemek.jpg          243×174  ratio 1.40 → landscape  ★ NEW
  { id: 34, src: '/images/yemek.jpg', alt: 'Ali Baba Kebapçısı spesiyali — günün yemeği', category: 'grill', aspect: 'landscape' },

  // ── Meze & Yemekler — new additions ──────────────────────────────────────
  // meze 2.jpg         243×203  ratio 1.20 → landscape  ★ NEW
  { id: 35, src: '/images/meze%202.jpg', alt: 'Taze meze seçkisi — günlük hazırlanan', category: 'meze', aspect: 'landscape' },
  // katmer 3.jpg       243×174  ratio 1.40 → landscape  ★ NEW
  { id: 36, src: '/images/katmer%203.jpg', alt: 'Katmer — geleneksel Gaziantep tatlısı', category: 'meze', aspect: 'landscape' },
  // çay 2.jpg          243×174  ratio 1.40 → landscape  ★ NEW
  { id: 37, src: '/images/çay%202.jpg', alt: 'Türk çayı — demli lale bardak servisi', category: 'meze', aspect: 'landscape' },
]

const CATEGORY_KEYS: { value: GalleryCategory; labelKey: string }[] = [
  { value: 'all', labelKey: 'gallery.page.cat.all' },
  { value: 'grill', labelKey: 'gallery.page.cat.grill' },
  { value: 'meze', labelKey: 'gallery.page.cat.meze' },
  { value: 'atmosphere', labelKey: 'gallery.page.cat.atmosphere' },
]

// Lightbox
function Lightbox({
  images,
  startId,
  onClose,
}: {
  images: GalleryItem[]
  startId: number
  onClose: () => void
}) {
  const [idx, setIdx] = useState(images.findIndex(img => img.id === startId))
  const nav = useCallback((dir: 1 | -1) => {
    setIdx(prev => (prev + dir + images.length) % images.length)
  }, [images])

  const current = images[idx]

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal/97 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="absolute top-5 right-5 text-cream/50 hover:text-cream p-2 transition-colors z-10"
        onClick={onClose}
        aria-label="Close"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Prev */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/50 hover:text-cream p-2 transition-colors z-10"
        onClick={e => { e.stopPropagation(); nav(-1) }}
        aria-label="Previous"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Image */}
      <img
        src={current.src}
        alt={current.alt}
        className="max-w-full max-h-[85vh] object-contain shadow-2xl"
        onClick={e => e.stopPropagation()}
      />

      {/* Next */}
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/50 hover:text-cream p-2 transition-colors z-10"
        onClick={e => { e.stopPropagation(); nav(1) }}
        aria-label="Next"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Caption + counter */}
      <div className="absolute bottom-5 left-0 right-0 text-center px-12">
        <p className="text-cream/40 text-xs tracking-wide">{current.alt}</p>
        <p className="text-cream/20 text-[10px] mt-1">{idx + 1} / {images.length}</p>
      </div>
    </div>
  )
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all')
  const [lightboxId, setLightboxId] = useState<number | null>(null)
  const { t } = useLanguage()

  const filtered = activeCategory === 'all'
    ? ALL_IMAGES
    : ALL_IMAGES.filter(img => img.category === activeCategory)

  return (
    <PageTransition>
      <div className="min-h-screen bg-charcoal pt-20">

        {/* ── Hero ── */}
        <div className="relative py-24 text-center overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/images/meze.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
            }}
          />
          <div className="absolute inset-0 bg-charcoal/72" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-charcoal" />
          <div className="relative z-10 px-4">
            <span className="section-subtitle">{t('gallery.page.badge')}</span>
            <h1 className="font-serif text-5xl sm:text-6xl text-cream text-shadow-lg">{t('gallery.page.title')}</h1>
          </div>
        </div>

        {/* ── Sticky Filter ── */}
        <div className="sticky top-20 z-40 bg-charcoal/97 backdrop-blur-sm border-b border-cream/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto scrollbar-hide">
            <div className="flex whitespace-nowrap">
              {CATEGORY_KEYS.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-5 sm:px-7 py-4 text-[11px] tracking-[0.25em] uppercase font-medium border-b-2 transition-all duration-200 ${
                    activeCategory === cat.value
                      ? 'text-terracotta border-terracotta'
                      : 'text-cream/40 border-transparent hover:text-cream/70'
                  }`}
                >
                  {t(cat.labelKey)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Masonry Grid (CSS columns) ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
          <div
            className="gap-3"
            style={{ columns: 'var(--gallery-cols, 2)', columnGap: '12px' }}
          >
            <style>{`
              @media (min-width: 640px) { :root { --gallery-cols: 3; } }
              @media (min-width: 1024px) { :root { --gallery-cols: 4; } }
            `}</style>
            {filtered.map(img => (
              <div
                key={img.id}
                className="break-inside-avoid mb-3 overflow-hidden cursor-pointer group relative"
                onClick={() => setLightboxId(img.id)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover block transition-transform duration-500 group-hover:scale-[1.04]"
                  onLoad={e => (e.target as HTMLImageElement).classList.add('loaded')}
                  style={{
                    aspectRatio:
                      img.aspect === 'portrait' ? '3/4' :
                      img.aspect === 'landscape' ? '4/3' : '1/1',
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-90 group-hover:scale-100">
                    <div className="w-10 h-10 border border-cream/70 flex items-center justify-center">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-cream/20 font-serif text-2xl py-20">No images found.</p>
          )}
        </div>

        {/* Lightbox */}
        {lightboxId !== null && (
          <Lightbox
            images={filtered}
            startId={lightboxId}
            onClose={() => setLightboxId(null)}
          />
        )}
      </div>
    </PageTransition>
  )
}
