import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import PageTransition from '../components/PageTransition'
import ReservationForm from '../components/ReservationForm'

const PERKS = [
  { icon: '🔥', keyEn: 'reservations.perk1', keyTr: 'reservations.perk1.tr' },
  { icon: '🥩', keyEn: 'reservations.perk2', keyTr: 'reservations.perk2.tr' },
  { icon: '🌿', keyEn: 'reservations.perk3', keyTr: 'reservations.perk3.tr' },
  { icon: '📍', keyEn: 'reservations.perk4', keyTr: 'reservations.perk4.tr' },
]

export default function ReservationsPage() {
  const { language, t } = useLanguage()

  return (
    <PageTransition>
      <div className="min-h-screen bg-charcoal pt-20">

        {/* ── Hero ── */}
        <div className="relative py-20 sm:py-24 text-center overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(/images/table-setting.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center center',
            }}
          />
          <div className="absolute inset-0 bg-charcoal/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-charcoal" />
          <div className="relative z-10 px-4">
            <span className="section-subtitle">{t('reservations.badge')}</span>
            <h1 className="font-serif text-5xl sm:text-6xl text-cream text-shadow-lg">{t('reservations.title')}</h1>
            <p className="text-cream/55 text-base max-w-xl mx-auto mt-4 font-light">
              {t('reservations.subtitle')}
            </p>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
          <div className="grid lg:grid-cols-5 gap-10 xl:gap-16">

            {/* ── Sidebar ── */}
            <div className="lg:col-span-2 space-y-8">

              {/* Info card */}
              <div className="bg-charcoal-800 border border-cream/10 p-7">
                <h3 className="font-serif text-cream text-xl mb-6">{t('reservations.sidebar.title')}</h3>
                <div className="space-y-5">
                  <div>
                    <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase font-medium mb-1.5">{t('map.address.label')}</div>
                    <p className="text-cream/55 text-sm font-light leading-relaxed">{t('map.address')}</p>
                  </div>
                  <div>
                    <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase font-medium mb-1.5">{t('map.hours.label')}</div>
                    <p className="text-cream/55 text-sm font-light">{t('map.hours')}</p>
                  </div>
                  <div>
                    <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase font-medium mb-1.5">{t('map.phone.label')}</div>
                    <a href={`tel:${t('map.phone')}`} className="text-cream/55 hover:text-terracotta text-sm font-light transition-colors">
                      {t('map.phone')}
                    </a>
                  </div>
                </div>
              </div>

              {/* Perks */}
              <div className="space-y-3">
                {PERKS.map(p => (
                  <div key={p.keyEn} className="flex items-start gap-3 text-sm">
                    <span className="text-base flex-shrink-0 mt-0.5">{p.icon}</span>
                    <p className="text-cream/50 font-light leading-relaxed">
                      {language === 'en' ? t(p.keyEn) : t(p.keyTr)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Walk-in note */}
              <p className="text-cream/25 text-xs leading-relaxed border-t border-cream/8 pt-6">
                {t('reservations.walkin')}
              </p>
            </div>

            {/* ── Form ── */}
            <div className="lg:col-span-3">
              <div className="bg-charcoal-800 border border-cream/10 p-7 sm:p-9">
                <h2 className="font-serif text-cream text-2xl mb-7">{t('reservations.form.title')}</h2>
                <ReservationForm />
              </div>

              <p className="text-cream/20 text-[10px] text-center mt-5 tracking-wide">
                {t('reservations.privacy')}{' '}
                <Link to="/contact" className="underline hover:text-cream/40 transition-colors">
                  {t('reservations.privacy.link')}
                </Link>
              </p>
            </div>

          </div>
        </div>

      </div>
    </PageTransition>
  )
}
