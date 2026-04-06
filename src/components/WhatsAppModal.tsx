import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { buildCustomerWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp'
import { whatsappConfig } from '../config/env'

interface ReservationSummary {
  name: string
  phone: string
  date: string
  time: string
  guests: string
}

interface Props {
  data: ReservationSummary
  onClose: () => void
}

export default function WhatsAppModal({ data, onClose }: Props) {
  const { language, t } = useLanguage()

  const waUrl = buildWhatsAppUrl(
    whatsappConfig.number,
    buildCustomerWhatsAppMessage(data, language),
  )

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-charcoal-800 border border-cream/15 max-w-md w-full p-8 text-center shadow-2xl"
          initial={{ scale: 0.9, y: 16 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={e => e.stopPropagation()}
        >
          <div className="text-5xl mb-5">🔥</div>

          <h3 className="font-serif text-2xl text-cream mb-2">{t('reservations.success.title')}</h3>
          <p className="text-cream/60 text-sm leading-relaxed mb-6">{t('reservations.success.body')}</p>

          {/* Summary */}
          <div className="bg-charcoal border border-cream/10 p-5 text-left space-y-2.5 mb-6">
            {[
              { label: t('reservations.form.name'), value: data.name },
              { label: t('reservations.form.date'), value: data.date },
              { label: t('reservations.form.time'), value: data.time },
              { label: t('reservations.form.guests'), value: `${data.guests} ${t('reservations.form.guests.unit')}` },
              { label: t('reservations.form.phone'), value: data.phone },
            ].map(row => (
              <div key={row.label} className="flex justify-between gap-4 text-sm">
                <span className="text-cream/40 flex-shrink-0">{row.label}</span>
                <span className="text-cream text-right">{row.value}</span>
              </div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          {whatsappConfig.isConfigured && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold py-3 px-6 transition-colors duration-200 mb-3"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {t('reservations.whatsapp.cta')}
            </a>
          )}

          <button onClick={onClose} className="btn-primary w-full text-[11px]">
            {t('reservations.success.close')}
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
