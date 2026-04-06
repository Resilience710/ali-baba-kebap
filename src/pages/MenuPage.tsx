import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useMenuItems } from '../hooks/useMenuItems'
import { Analytics } from '../services/analytics'
import type { DietaryType } from '../data/menuData'
import type { MenuItemDoc } from '../services/menuService'

type CategoryFilter = 'all' | MenuItemDoc['category']

const CATEGORIES: { labelKey: string; value: CategoryFilter }[] = [
  { labelKey: 'menu.filter.all', value: 'all' },
  { labelKey: 'menu.filter.meze', value: 'meze' },
  { labelKey: 'menu.filter.starter', value: 'starter' },
  { labelKey: 'menu.filter.pide', value: 'pide' },
  { labelKey: 'menu.filter.lahmacun', value: 'lahmacun' },
  { labelKey: 'menu.filter.grill', value: 'grill' },
  { labelKey: 'menu.filter.durum', value: 'durum' },
  { labelKey: 'menu.filter.signature', value: 'signature' },
  { labelKey: 'menu.filter.dessert', value: 'dessert' },
  { labelKey: 'menu.filter.drinks', value: 'drinks' },
]

// ── Dietary badge ──────────────────────────────────────────────────────────
const DIETARY_CONFIG: Record<
  NonNullable<DietaryType>,
  { emoji: string; labelKey: string; className: string }
> = {
  spicy: {
    emoji: '🌶',
    labelKey: 'menu.badge.spicy',
    className: 'text-red-400 border-red-400/25 bg-red-400/8',
  },
  vegetarian: {
    emoji: '🌿',
    labelKey: 'menu.badge.vegetarian',
    className: 'text-emerald-400 border-emerald-400/25 bg-emerald-400/8',
  },
  'signature-meat': {
    emoji: '🔥',
    labelKey: 'menu.badge.meat',
    className: 'text-terracotta border-terracotta/25 bg-terracotta/8',
  },
}

function MenuSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex gap-4 p-4 sm:p-5 border border-cream/8 bg-charcoal-800 animate-pulse">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-cream/10 flex-shrink-0" />
          <div className="flex-1 space-y-2 pt-1">
            <div className="h-4 bg-cream/10 rounded w-2/3" />
            <div className="h-3 bg-cream/8 rounded w-full" />
            <div className="h-3 bg-cream/8 rounded w-4/5" />
          </div>
        </div>
      ))}
    </div>
  )
}

function DietaryBadge({ type }: { type: DietaryType }) {
  const { t } = useLanguage()
  if (!type) return null
  const cfg = DIETARY_CONFIG[type]
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] border px-2 py-0.5 font-medium ${cfg.className}`}
    >
      <span>{cfg.emoji}</span>
      {t(cfg.labelKey)}
    </span>
  )
}

// ── Menu Card ──────────────────────────────────────────────────────────────
function MenuCard({ item }: { item: MenuItemDoc }) {
  const { language, t } = useLanguage()
  const name = language === 'en' ? item.nameEn : item.nameTr
  const description = language === 'en' ? item.descriptionEn : item.descriptionTr

  return (
    <article className="flex gap-4 p-4 sm:p-5 border border-cream/8 hover:border-terracotta/30 bg-charcoal-800 transition-all duration-300 group">
      {/* Thumbnail */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden">
        <img
          src={item.imageUrl}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {item.isChefSpecial && (
          <div className="absolute top-0 left-0 w-full bg-terracotta/90 text-center py-0.5">
            <span className="text-cream text-[8px] tracking-[0.2em] uppercase font-semibold leading-none">
              ★
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-serif text-cream text-base sm:text-lg leading-tight">{name}</h3>
          <span className="font-semibold text-terracotta text-sm sm:text-base flex-shrink-0 tabular-nums">
            ₺{item.price}
          </span>
        </div>

        <p className="text-cream/45 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-3 font-light">
          {description}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {item.isChefSpecial && (
            <span className="text-[10px] bg-terracotta text-cream px-2.5 py-0.5 tracking-[0.15em] uppercase font-medium">
              {t('menu.badge.special')}
            </span>
          )}
          <DietaryBadge type={item.dietary} />
        </div>
      </div>
    </article>
  )
}

// ── Menu Page ──────────────────────────────────────────────────────────────
export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all')
  const { t } = useLanguage()
  const { items, loading } = useMenuItems()

  const filtered =
    activeCategory === 'all'
      ? items
      : items.filter(item => item.category === activeCategory)

  return (
    <div className="min-h-screen bg-charcoal pt-20">

      {/* ── Page Hero ── */}
      <div className="relative py-20 sm:py-24 text-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1920&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-charcoal/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-charcoal" />
        <div className="relative z-10 px-4">
          <span className="section-subtitle">{t('menu.subtitle')}</span>
          <h1 className="section-title text-5xl sm:text-6xl">{t('menu.title')}</h1>
          <div className="section-divider" />
        </div>
      </div>

      {/* ── Sticky Filter Tabs ── */}
      <div className="sticky top-20 z-40 bg-charcoal/97 backdrop-blur-sm border-b border-cream/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 overflow-x-auto scrollbar-hide">
          <div className="flex whitespace-nowrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat.value}
                onClick={() => { setActiveCategory(cat.value); Analytics.menuFilterClick(cat.value) }}
                className={`px-4 sm:px-6 py-4 text-[10px] sm:text-[11px] tracking-[0.25em] uppercase font-medium border-b-2 transition-all duration-200 ${
                  activeCategory === cat.value
                    ? 'text-terracotta border-terracotta'
                    : 'text-cream/40 border-transparent hover:text-cream/70 hover:border-cream/20'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Item Grid ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 pb-20">
        {loading ? (
          <MenuSkeleton />
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
            {filtered.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-cream/20 font-serif text-2xl">
            {t('menu.empty')}
          </div>
        )}
      </div>

    </div>
  )
}
