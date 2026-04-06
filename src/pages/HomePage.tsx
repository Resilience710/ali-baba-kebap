import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import MenuPreview from '../components/MenuPreview'
import GoogleReviewsSection from '../components/GoogleReviewsSection'
import CTASection from '../components/CTASection'
import MapSection from '../components/MapSection'
import PageTransition from '../components/PageTransition'

export default function HomePage() {
  return (
    <PageTransition>
      {/* 1. Hero — premium split-layout, first impression */}
      <HeroSection />

      {/* 2. Why Ali Baba — 3 feature cards (fresh ingredients, grill mastery, fast delivery) */}
      <AboutSection />

      {/* 3. Menu Preview — category tabs + featured dishes */}
      <MenuPreview />

      {/* 4. Google Reviews — social proof */}
      <GoogleReviewsSection />

      {/* 5. CTA Band — visit us + quick action cards */}
      <CTASection />

      {/* 6. Map — location & directions */}
      <MapSection />
    </PageTransition>
  )
}
