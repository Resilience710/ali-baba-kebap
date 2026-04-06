import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls the window to (0, 0) on every route change.
 *
 * Placed inside <BrowserRouter> so useLocation() is available.
 * Fires before the incoming page animates in, which is correct —
 * AnimatePresence mounts the new route while the old one exits,
 * so the scroll reset happens at the start of the transition, not the end.
 *
 * Back/forward navigation: browsers restore scroll position via the
 * History API's scrollRestoration. We set it to 'manual' so the browser
 * doesn't fight our reset. If you want native back/forward scroll
 * restoration, remove that line and add a condition:
 *   if (navigation.navigationType !== 'pop') window.scrollTo(0, 0)
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Disable browser's own scroll restoration so it doesn't conflict
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
