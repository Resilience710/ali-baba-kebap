import { useState, useEffect, useCallback } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { reviews } from '../data/reviewsData'

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? 'text-terracotta' : 'text-cream/15'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function ReviewsSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const { language, t } = useLanguage()

  const next = useCallback(() => {
    setActiveIndex(prev => (prev + 1) % reviews.length)
  }, [])

  const prev = useCallback(() => {
    setActiveIndex(prev => (prev - 1 + reviews.length) % reviews.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(next, 5500)
    return () => clearInterval(timer)
  }, [paused, next])

  const active = reviews[activeIndex]

  return (
    <section className="py-24 lg:py-32 bg-charcoal grill-texture">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-subtitle">{t('reviews.badge')}</span>
          <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>{t('reviews.title')}</h2>
          <div className="section-divider" />
        </div>

        {/* Slider */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Opening quote mark */}
          <div className="text-center mb-2 pointer-events-none select-none">
            <span
              className="font-serif text-terracotta/20 leading-none"
              style={{ fontSize: '7rem', lineHeight: '1' }}
            >
              "
            </span>
          </div>

          {/* Review text — key forces re-animation on change */}
          <blockquote
            key={active.id}
            className="font-serif italic text-xl sm:text-2xl text-cream/85 text-center leading-relaxed -mt-10 animate-fade-in"
          >
            {language === 'en' ? active.textEn : active.textTr}
          </blockquote>

          {/* Reviewer */}
          <div className="flex flex-col items-center gap-3 mt-10">
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-terracotta flex items-center justify-center shadow-lg">
              <span className="font-serif text-cream font-bold text-sm">{active.avatarInitials}</span>
            </div>

            <Stars count={active.rating} />

            <div className="text-center">
              <p className="text-cream font-medium text-sm">{active.name}</p>
              <p className="text-cream/35 text-xs mt-0.5 tracking-wide">
                {active.date} · {active.source}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-5 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 border border-cream/20 hover:border-terracotta text-cream/40 hover:text-terracotta flex items-center justify-center transition-all duration-200"
              aria-label="Previous review"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dot indicators */}
            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? 'w-5 h-2 bg-terracotta'
                      : 'w-2 h-2 bg-cream/20 hover:bg-cream/40'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 border border-cream/20 hover:border-terracotta text-cream/40 hover:text-terracotta flex items-center justify-center transition-all duration-200"
              aria-label="Next review"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
