import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

interface VideoItem {
  id: number
  youtubeId: string
  titleEn: string
  titleTr: string
  durationLabel: string
  thumbnail: string
}

const VIDEOS: VideoItem[] = [
  {
    id: 1,
    youtubeId: 'Jf3bqQ1Ub0Q',
    titleEn: 'The Adana on the Grill',
    titleTr: 'Ocakbaşında Adana',
    durationLabel: '1:24',
    thumbnail: 'https://images.unsplash.com/photo-1599921841143-819065a55cc6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    youtubeId: 'M6f2L3rFJ0M',
    titleEn: 'The Art of Meze',
    titleTr: 'Meze Sanatı',
    durationLabel: '2:05',
    thumbnail: 'https://images.unsplash.com/photo-1576402187878-974f70c890a5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    youtubeId: 'Jf3bqQ1Ub0Q',
    titleEn: 'Karaköy at Dusk',
    titleTr: 'Gün Batımında Karaköy',
    durationLabel: '0:58',
    thumbnail: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    youtubeId: 'M6f2L3rFJ0M',
    titleEn: 'Fire & Craft',
    titleTr: 'Ateş ve Zanaat',
    durationLabel: '1:47',
    thumbnail: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
  },
]

function PlayIcon() {
  return (
    <svg className="w-6 h-6 text-cream ml-0.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

export default function VideoGallery() {
  const [playingId, setPlayingId] = useState<number | null>(null)
  const { language, t } = useLanguage()

  return (
    <section className="py-24 lg:py-32 bg-charcoal grill-texture overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-subtitle">{t('videos.badge')}</span>
          <h2 className="section-title">{t('videos.title')}</h2>
          <div className="section-divider" />
        </div>

        {/* Horizontal scroll on mobile, grid on md+ */}
        <div className="flex gap-4 md:gap-5 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4">
          {VIDEOS.map(video => (
            <div
              key={video.id}
              className="relative flex-shrink-0 w-72 md:w-auto overflow-hidden group cursor-pointer"
              style={{ aspectRatio: '16/9' }}
            >
              {playingId === video.id ? (
                /* ── Embedded player ── */
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={language === 'en' ? video.titleEn : video.titleTr}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                /* ── Thumbnail with play overlay ── */
                <button
                  className="absolute inset-0 w-full h-full text-left"
                  onClick={() => setPlayingId(video.id)}
                  aria-label={`Play: ${language === 'en' ? video.titleEn : video.titleTr}`}
                >
                  <img
                    src={video.thumbnail}
                    alt={language === 'en' ? video.titleEn : video.titleTr}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />

                  {/* Darken overlay */}
                  <div className="absolute inset-0 bg-charcoal/35 group-hover:bg-charcoal/20 transition-colors duration-300" />

                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-terracotta/90 group-hover:bg-terracotta group-hover:scale-110 transition-all duration-300 shadow-xl flex items-center justify-center">
                      <PlayIcon />
                    </div>
                  </div>

                  {/* Duration badge */}
                  <div className="absolute top-3 right-3 bg-charcoal/70 text-cream text-[10px] font-medium px-2 py-0.5 tracking-wide">
                    {video.durationLabel}
                  </div>

                  {/* Title bar */}
                  <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-charcoal via-charcoal/60 to-transparent">
                    <p className="text-cream text-sm font-medium leading-tight">
                      {language === 'en' ? video.titleEn : video.titleTr}
                    </p>
                  </div>
                </button>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
