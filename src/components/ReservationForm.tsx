import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { useLanguage } from '../contexts/LanguageContext'
import { emailjsConfig } from '../config/env'
import { saveReservation } from '../services/reservationService'
import { useBookedSlots } from '../hooks/useBookedSlots'
import { Analytics } from '../services/analytics'
import WhatsAppModal from './WhatsAppModal'
import DatePicker from './DatePicker'
import { checkReservationRateLimit, sanitizeName, sanitizePhone, sanitizeText } from '../utils/security'

const MAX_PER_SLOT = 3
const MIN_HOURS_AHEAD = 4

// 1-hour intervals from 12:00 to 23:00
const TIME_SLOTS = Array.from({ length: 12 }, (_, i) => `${12 + i}:00`)

function todayString() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getAvailableSlots(date: string): string[] {
  if (!date) return TIME_SLOTS
  const today = todayString()
  if (date < today) return []
  if (date > today) return TIME_SLOTS

  // Today: only slots at least MIN_HOURS_AHEAD from now
  const minTime = new Date(Date.now() + MIN_HOURS_AHEAD * 60 * 60 * 1000)
  return TIME_SLOTS.filter(slot => {
    const [h] = slot.split(':').map(Number)
    const slotTime = new Date()
    slotTime.setHours(h, 0, 0, 0)
    return slotTime >= minTime
  })
}

interface FormData {
  name: string
  phone: string
  date: string
  time: string
  guests: string
  specialRequests: string
}

const INITIAL: FormData = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: '2',
  specialRequests: '',
}

interface FieldProps {
  label: string
  required?: boolean
  children: React.ReactNode
}
function Field({ label, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-cream/60 text-[11px] tracking-[0.2em] uppercase font-medium">
        {label}
        {required && <span className="text-terracotta ml-1">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full bg-charcoal border border-cream/15 text-cream placeholder-cream/25 px-4 py-3 text-sm focus:outline-none focus:border-terracotta transition-colors duration-200'

export default function ReservationForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { t } = useLanguage()

  const { slotCounts, loading: slotsLoading } = useBookedSlots(formData.date)

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setFormData(prev => ({ ...prev, [field]: e.target.value }))

  function handleDateChange(date: string) {
    // Reset time when date changes
    setFormData(prev => ({ ...prev, date, time: '' }))
  }

  const availableSlots = getAvailableSlots(formData.date)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Rate limit check
    const rateCheck = checkReservationRateLimit()
    if (!rateCheck.allowed) {
      setError(`Çok fazla istek gönderdiniz. Lütfen ${rateCheck.waitMinutes} dakika sonra tekrar deneyin.`)
      return
    }

    setSubmitting(true)
    setError(null)

    // Sanitize all inputs before saving
    const sanitized = {
      name: sanitizeName(formData.name),
      phone: sanitizePhone(formData.phone),
      date: formData.date,
      time: formData.time,
      guests: formData.guests,
      specialRequests: sanitizeText(formData.specialRequests, 500),
    }

    try {
      await saveReservation(sanitized)

      if (emailjsConfig.isConfigured) {
        try {
          await emailjs.send(
            emailjsConfig.serviceId,
            emailjsConfig.templateId,
            {
              from_name: sanitized.name,
              phone: sanitized.phone,
              date: sanitized.date,
              time: sanitized.time,
              guests: sanitized.guests,
              special_requests: sanitized.specialRequests || '—',
            },
            { publicKey: emailjsConfig.publicKey },
          )
        } catch {
          // Email notification failure is non-blocking
        }
      }

      Analytics.reservationSubmit(sanitized.guests)
      setSuccess(true)
    } catch {
      setError(t('reservations.error'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">

        {/* Name + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label={t('reservations.form.name')} required>
            <input
              type="text"
              placeholder="Ali Yıldız"
              value={formData.name}
              onChange={set('name')}
              required
              minLength={2}
              className={inputClass}
            />
          </Field>
          <Field label={t('reservations.form.phone')} required>
            <input
              type="tel"
              placeholder="+90 5__ ___ __ __"
              value={formData.phone}
              onChange={set('phone')}
              required
              className={inputClass}
            />
          </Field>
        </div>

        {/* Date + Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label={t('reservations.form.date')} required>
            <DatePicker
              value={formData.date}
              onChange={handleDateChange}
              placeholder={t('reservations.form.date.placeholder') || 'Tarih seçin'}
            />
          </Field>
          <Field label={t('reservations.form.time')} required>
            <select
              value={formData.time}
              onChange={set('time')}
              required
              className={inputClass}
              disabled={!formData.date || slotsLoading}
            >
              <option value="" disabled>
                {slotsLoading
                  ? t('reservations.slots.loading')
                  : !formData.date
                  ? 'Önce tarih seçin'
                  : availableSlots.length === 0
                  ? 'Bu gün için uygun saat yok'
                  : t('reservations.form.time.placeholder')}
              </option>
              {availableSlots.map(slot => {
                const count = slotCounts[slot] ?? 0
                const full = count >= MAX_PER_SLOT
                return (
                  <option key={slot} value={slot} disabled={full}>
                    {full ? `${slot} — Dolu` : slot}
                  </option>
                )
              })}
            </select>
          </Field>
        </div>

        {/* Guests */}
        <Field label={t('reservations.form.guests')} required>
          <select
            value={formData.guests}
            onChange={set('guests')}
            required
            className={inputClass}
          >
            {Array.from({ length: 8 }, (_, i) => i + 1).map(n => (
              <option key={n} value={String(n)}>
                {n} {t('reservations.form.guests.unit')}
              </option>
            ))}
          </select>
        </Field>

        {/* Special Requests */}
        <Field label={t('reservations.form.special')}>
          <textarea
            placeholder={t('reservations.form.special.placeholder')}
            value={formData.specialRequests}
            onChange={set('specialRequests')}
            rows={3}
            className={`${inputClass} resize-none`}
          />
        </Field>

        {/* Error */}
        {error && (
          <div className="border border-red-500/40 bg-red-500/10 text-red-400 text-sm px-4 py-3">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full text-[11px] relative disabled:opacity-60 disabled:cursor-not-allowed mt-2"
        >
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {t('reservations.form.submitting')}
            </span>
          ) : (
            t('reservations.form.submit')
          )}
        </button>

        <p className="text-cream/25 text-[10px] text-center tracking-wide">
          {t('reservations.form.note')}
        </p>
      </form>

      <AnimatePresence>
        {success && (
          <motion.div key="wa-modal">
            <WhatsAppModal
              data={formData}
              onClose={() => { setSuccess(false); setFormData(INITIAL) }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
