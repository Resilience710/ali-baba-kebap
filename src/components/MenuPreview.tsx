import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { useMenuItems } from '../hooks/useMenuItems'
import { type MenuItemDoc } from '../services/menuService'
import ScrollReveal from './ScrollReveal'

type Category = 'all' | MenuItemDoc['category']

const TABS: { key: Category; labelKey: string }[] = [
  { key: 'all',       labelKey: 'menu.filter.all' },
  { key: 'grill',     labelKey: 'menu.filter.grill' },
  { key: 'meze',      labelKey: 'menu.filter.meze' },
  { key: 'signature', labelKey: 'menu.filter.signature' },
  { key: 'dessert',   labelKey: 'menu.filter.dessert' },
  { key: 'drinks',    labelKey: 'menu.filter.drinks' },
]

function filterItems(items: MenuItemDoc[], category: Category): MenuItemDoc[] {
  const active = category === 'all'
    ? items.filter(i => i.isActive)
    : items.filter(i => i.isActive && i.category === category)
  return active.slice(0, 6)
}

// ── Card ─────────────────────────────────────────────────────────────────────
function MenuCard({ item, language, t }: { item: MenuItemDoc; language: string; t: (k: string) => string }) {
  const name = language === 'en' ? item.nameEn : item.nameTr
  const desc = language === 'en' ? item.descriptionEn : item.descriptionTr

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.3 }}
      className="group rounded-2xl overflow-hidden border border-white/6 bg-charcoal-800
                 hover:border-terracotta/25 hover:-translate-y-1.5 transition-all duration-400"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={item.imageUrl}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onLoad={e => (e.target as HTMLImageElement).classList.add('loaded')}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />

        {/* Badges top-left */}
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {item.isChefSpecial && (
            <span className="text-[9px] bg-terracotta text-white px-2.5 py-1 rounded-full tracking-widest uppercase font-semibold shadow-lg">
              {t('menu.badge.special')}
            </span>
          )}
          {item.dietary === 'spicy' && (
            <span className="text-[9px] bg-orange-500/90 text-white px-2.5 py-1 rounded-full tracking-wide uppercase font-semibold">
              {t('menu.badge.spicy')}
            </span>
          )}
        </div>

        {/* Price badge bottom-right */}
        <div className="absolute bottom-3 right-3">
          <span
            className="text-white font-bold text-sm px-3 py-1.5 rounded-xl"
            style={{ background: 'rgba(29,28,28,0.85)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            ₺{item.price}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-bold text-base text-white group-hover:text-terracotta transition-colors duration-300 leading-snug">
            {name}
          </h3>
          {/* Star decoration */}
          <div className="flex gap-0.5 flex-shrink-0 pt-0.5">
            {[1,2,3,4,5].map(s => (
              <svg key={s} className="w-3 h-3 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
        <p className="text-white/45 text-sm leading-relaxed line-clamp-2 font-light">{desc}</p>

        {/* View details link */}
        <div className="mt-4 pt-4 border-t border-white/6 flex items-center justify-between">
          <span className="text-white/30 text-xs uppercase tracking-widest font-medium">
            {t(`menu.cat.${item.category}`) || item.category}
          </span>
          <Link
            to="/menu"
            className="text-terracotta text-xs font-semibold tracking-wide hover:text-terracotta-light transition-colors flex items-center gap-1"
          >
            {t('menuPreview.details')}
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

// ── Skeleton ─────────────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/6 bg-charcoal-800 animate-pulse">
      <div className="h-52 bg-white/5" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-white/8 rounded-lg w-2/3" />
        <div className="h-3 bg-white/5 rounded-lg w-full" />
        <div className="h-3 bg-white/5 rounded-lg w-4/5" />
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────
export default function MenuPreview() {
  const { language, t } = useLanguage()
  const { items, loading } = useMenuItems()
  const [activeTab, setActiveTab] = useState<Category>('all')

  const displayed = filterItems(items, activeTab)

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-charcoal">
      {/* Subtle background */}
      <div className="absolute inset-0 dot-grid-bg opacity-40 pointer-events-none" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(226,41,63,0.05) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <ScrollReveal className="text-center mb-12">
          <span className="section-subtitle">{t('menuPreview.badge')}</span>
          <h2 className="section-title mb-4" style={{ whiteSpace: 'pre-line' }}>
            {t('menuPreview.title')}
          </h2>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            {t('menuPreview.note')}
          </p>
        </ScrollReveal>

        {/* Category tabs */}
        <ScrollReveal delay={0.1} className="mb-10">
          <div className="flex gap-2 flex-wrap justify-center">
            {TABS.map(tab => {
              const isActive = activeTab === tab.key
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300"
                  style={
                    isActive
                      ? { background: '#E2293F', color: '#fff', boxShadow: '0 4px 16px rgba(226,41,63,0.3)' }
                      : { background: 'rgba(37,36,36,0.8)', color: 'rgba(248,248,248,0.5)', border: '1px solid rgba(255,255,255,0.08)' }
                  }
                >
                  {t(tab.labelKey)}
                </button>
              )
            })}
          </div>
        </ScrollReveal>

        {/* Items grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              : displayed.length > 0
                ? displayed.map(item => (
                    <MenuCard key={item.id} item={item} language={language} t={t} />
                  ))
                : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="col-span-full text-center py-16 text-white/30"
                    >
                      {t('menu.empty')}
                    </motion.div>
                  )
            }
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <ScrollReveal className="text-center mt-14" delay={0.2}>
          <Link to="/menu" className="btn-primary inline-flex items-center gap-2.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            {t('menuPreview.cta')}
          </Link>
        </ScrollReveal>

      </div>
    </section>
  )
}
