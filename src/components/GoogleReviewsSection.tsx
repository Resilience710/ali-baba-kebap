import { useLanguage } from '../contexts/LanguageContext'
import { useGoogleReviews, type GoogleReview } from '../hooks/useGoogleReviews'
import { googleConfig } from '../config/env'
import ScrollReveal from './ScrollReveal'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Rating: ${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-brand-gold' : 'text-white/10'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Avatar({ name, photoUrl }: { name: string; photoUrl: string }) {
  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={name}
        loading="lazy"
        className="w-11 h-11 rounded-full object-cover border-2 border-white/10"
      />
    )
  }
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
  return (
    <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
         style={{ background: 'linear-gradient(135deg, #E2293F, #C21E32)' }}>
      <span className="text-white text-sm font-bold">{initials}</span>
    </div>
  )
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const snippet = review.text.length > 180 ? review.text.slice(0, 180).trimEnd() + '…' : review.text

  return (
    <div
      className="flex flex-col gap-5 p-6 md:p-7 h-full min-w-[300px] md:min-w-0 snap-start
                 rounded-2xl border border-white/6 bg-charcoal-800 transition-all duration-400
                 hover:-translate-y-1.5 group"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(226,41,63,0.2)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.06)' }}
    >
      {/* Stars + Google icon */}
      <div className="flex justify-between items-center">
        <Stars rating={review.rating} />
        <div className="bg-white p-1.5 rounded-lg shadow-sm flex-shrink-0">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
        </div>
      </div>

      {/* Quote */}
      <blockquote className="text-white/70 text-sm leading-relaxed font-light flex-1">
        "{snippet}"
      </blockquote>

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-5 border-t border-white/8">
        <Avatar name={review.authorName} photoUrl={review.photoUrl} />
        <div>
          <p className="text-white font-semibold text-sm">{review.authorName}</p>
          <p className="text-white/35 text-xs mt-0.5">{review.relativeTime}</p>
        </div>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div className="flex flex-col gap-5 p-6 md:p-7 h-full min-w-[300px] md:min-w-0 snap-start
                    rounded-2xl border border-white/6 bg-charcoal-800 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="flex gap-1">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="w-4 h-4 bg-white/8 rounded" />)}</div>
        <div className="w-7 h-7 bg-white/8 rounded-lg" />
      </div>
      <div className="space-y-2.5 flex-1">
        {[1,0.9,0.75,0.6].map((w, i) => <div key={i} className="h-3.5 bg-white/6 rounded-lg" style={{ width: `${w*100}%` }} />)}
      </div>
      <div className="flex items-center gap-3 pt-5 border-t border-white/8">
        <div className="w-11 h-11 rounded-full bg-white/8" />
        <div className="space-y-2 flex-1">
          <div className="h-3.5 bg-white/8 rounded w-1/2" />
          <div className="h-3 bg-white/6 rounded w-1/3" />
        </div>
      </div>
    </div>
  )
}

export default function GoogleReviewsSection() {
  const { t, language } = useLanguage()
  const { reviews, status } = useGoogleReviews(googleConfig.mapsApiKey, googleConfig.placeId, language)

  const googleMapsUrl = googleConfig.placeId
    ? `https://www.google.com/maps/place/?q=place_id:${googleConfig.placeId}`
    : 'https://maps.google.com/'

  const displayReviews = reviews.slice(0, 3)

  return (
    <section className="relative py-24 lg:py-32 bg-charcoal overflow-hidden">
      <div className="absolute inset-0 pointer-events-none dot-grid-bg opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <ScrollReveal>
            <span className="section-subtitle">{t('google.reviews.badge')}</span>
            <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
              {t('google.reviews.title')}
            </h2>
          </ScrollReveal>

          {/* Rating summary */}
          <ScrollReveal delay={0.1} className="flex-shrink-0">
            <div
              className="flex items-center gap-5 px-6 py-4 rounded-2xl border border-white/8 bg-charcoal-800"
            >
              <div className="bg-white p-2.5 rounded-xl shadow-lg">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-bold text-white leading-none">{t('google.reviews.rating')}</span>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <div className="text-white/40 text-xs">{t('google.reviews.count')}</div>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex btn-primary text-xs px-5 py-3 ml-2"
              >
                {t('google.reviews.cta')}
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Reviews grid */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-5 pb-6 md:pb-0 snap-x snap-mandatory scrollbar-hide">
            {status === 'loading'
              ? Array.from({ length: 3 }).map((_, i) => (
                  <ScrollReveal key={`sk-${i}`} delay={0.1 + i * 0.1} className="snap-start min-w-[85vw] sm:min-w-[400px] md:min-w-0">
                    <SkeletonCard />
                  </ScrollReveal>
                ))
              : displayReviews.map((r, i) => (
                  <ScrollReveal key={r.id} delay={0.1 + i * 0.1} className="snap-start min-w-[85vw] sm:min-w-[400px] md:min-w-0">
                    <ReviewCard review={r} />
                  </ScrollReveal>
                ))}
          </div>
        </div>

        {/* Trust note + mobile CTA */}
        <ScrollReveal delay={0.35} className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 text-[11px] text-white/35 uppercase tracking-widest">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            {t('google.reviews.verified')}
          </p>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:hidden btn-primary text-xs"
          >
            {t('google.reviews.cta')}
          </a>
        </ScrollReveal>

      </div>
    </section>
  )
}
