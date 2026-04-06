import ReactGA from 'react-ga4'
import { ga4Config } from '../config/env'

export const Analytics = {
  init() {
    if (ga4Config.isConfigured) {
      ReactGA.initialize(ga4Config.measurementId)
    }
  },
  pageView(path: string) {
    if (ga4Config.isConfigured) {
      ReactGA.send({ hitType: 'pageview', page: path })
    }
  },
  reservationSubmit(guests: string) {
    if (ga4Config.isConfigured) {
      ReactGA.event('reservation_submit', { guests })
    }
  },
  menuFilterClick(category: string) {
    if (ga4Config.isConfigured) {
      ReactGA.event('menu_filter_click', { category })
    }
  },
}
