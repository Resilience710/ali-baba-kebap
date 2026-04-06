import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import PageTransition from '../components/PageTransition'


function SectionDivider() {
  return (
    <div className="flex items-center gap-4 my-16">
      <div className="flex-1 h-px bg-cream/10" />
      <span className="text-terracotta/50 text-lg">✦</span>
      <div className="flex-1 h-px bg-cream/10" />
    </div>
  )
}

export default function StoryPage() {
  const { t } = useLanguage()

  return (
    <PageTransition>
      <div className="min-h-screen bg-charcoal pt-20">

        {/* ── Hero ── */}
        <div className="relative py-28 sm:py-36 text-center overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/images/awning-lights.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
            }}
          />
          <div className="absolute inset-0 bg-charcoal/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-charcoal" />
          <div className="relative z-10 px-4">
            <span className="section-subtitle">{t('story.badge')}</span>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-cream text-shadow-lg leading-tight">
              {t('story.hero.title')}
            </h1>
          </div>
        </div>

        {/* ── Section 1: The Hearth of Istanbul ── */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">

            {/* Text */}
            <div>
              <span className="section-subtitle">{t('story.s1.badge')}</span>
              <h2 className="font-serif text-4xl sm:text-5xl text-cream leading-tight mb-8">
                {t('story.s1.title')}
              </h2>
              <div className="space-y-5">
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s1.p1')}</p>
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s1.p2')}</p>
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s1.p3')}</p>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-32 h-32 border border-terracotta/20 pointer-events-none" />
              <div className="overflow-hidden aspect-[3/4]">
                <img
                  src="/images/exterior-night.jpg"
                  alt="Ali Baba Kebap — Gece terası, ışıklı Karaköy akşamı"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-terracotta px-6 py-4">
                <div className="font-serif text-2xl text-cream font-bold">Karaköy</div>
                <div className="text-cream/70 text-[10px] tracking-[0.3em] uppercase">İstanbul</div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── Section 2: Tradition Meets the Bosphorus ── */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">

            {/* Image */}
            <div className="relative">
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-terracotta/15 pointer-events-none" />
              <div className="overflow-hidden aspect-video lg:aspect-[4/5]">
                <img
                  src="/images/dining-interior.jpg"
                  alt="Ali Baba Kebapçısı — İç mekan, sıcak Karaköy atmosferi"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Text */}
            <div>
              <span className="section-subtitle">{t('story.s2.badge')}</span>
              <h2 className="font-serif text-4xl sm:text-5xl text-cream leading-tight mb-8">
                {t('story.s2.title')}
              </h2>
              <div className="space-y-5">
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s2.p1')}</p>
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s2.p2')}</p>
              </div>

              {/* Values grid */}
              <div className="grid grid-cols-2 gap-4 mt-10">
                {[
                  { num: '104',   label: t('story.stat.menu') },
                  { num: '4.7★',  label: t('story.stat.rating') },
                  { num: '1.8K+', label: t('story.stat.reviews') },
                  { num: '15+',   label: t('story.stat.years') },
                ].map(s => (
                  <div key={s.label} className="border border-cream/10 p-4 text-center">
                    <div className="font-serif text-3xl text-terracotta font-bold">{s.num}</div>
                    <div className="text-cream/40 text-[10px] tracking-[0.2em] uppercase mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="bg-terracotta py-16 mt-8">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h3 className="font-serif text-3xl sm:text-4xl text-cream mb-3">{t('story.cta.title')}</h3>
            <p className="text-cream/70 mb-8 font-light">{t('story.cta.body')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/reservations" className="btn-outline border-cream text-cream hover:bg-cream min-w-[180px] text-center" style={{ color: 'inherit' }}>
                {t('story.cta.book')}
              </Link>
              <Link to="/menu" className="bg-cream text-charcoal font-medium px-8 py-3 uppercase tracking-widest text-xs hover:bg-cream-dark transition-colors min-w-[180px] text-center">
                {t('story.cta.menu')}
              </Link>
            </div>
          </div>
        </section>

      </div>
    </PageTransition>
  )
}
