import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { useReservations } from '../../hooks/useReservations'
import ReservationTable from '../../components/admin/ReservationTable'
import ReservationCalendar from '../../components/admin/ReservationCalendar'
import { emailjsConfig } from '../../config/env'
import type { ReservationDoc } from '../../services/reservationService'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function todayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function getNextSevenDaysEnd(): string {
  const d = new Date()
  d.setDate(d.getDate() + 7)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function isUpcoming(r: ReservationDoc): boolean {
  const today = todayStr()
  const end = getNextSevenDaysEnd()
  if (r.date < today || r.date > end) return false
  if (r.date === today) {
    const now = new Date()
    const [h, m] = r.time.split(':').map(Number)
    const slotTime = new Date()
    slotTime.setHours(h, m, 0, 0)
    return slotTime > now
  }
  return true
}

function formatDigestContent(reservations: ReservationDoc[]): string {
  if (reservations.length === 0) return 'Bugün için rezervasyon bulunmuyor.'
  return reservations
    .sort((a, b) => a.time.localeCompare(b.time))
    .map((r, i) =>
      `${i + 1}. ${r.time} — ${r.name} | ${r.guests} kişi | Tel: ${r.phone}${r.specialRequests ? ` | Not: ${r.specialRequests}` : ''}`
    )
    .join('\n')
}

export default function ReservationsAdminPage() {
  const { reservations, loading } = useReservations()
  const [filterDate, setFilterDate] = useState('')
  const [digestStatus, setDigestStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const today = todayStr()
  const upcoming = reservations.filter(isUpcoming)
  const displayed = filterDate ? upcoming.filter(r => r.date === filterDate) : upcoming
  const pending = upcoming.filter(r => r.status === 'pending')
  const todayCount = upcoming.filter(r => r.date === today && r.status !== 'rejected').length

  async function sendDailyDigest() {
    if (!emailjsConfig.digestConfigured) {
      alert('VITE_EMAILJS_DIGEST_TEMPLATE_ID henüz ayarlanmadı. .env dosyasını kontrol edin.')
      return
    }

    setDigestStatus('sending')

    const todayReservations = reservations.filter(
      r => r.date === today && r.status !== 'rejected'
    )

    const digestDate = new Date().toLocaleDateString('tr-TR', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    })

    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.digestTemplateId,
        {
          digest_date: digestDate,
          total_count: String(todayReservations.length),
          digest_content: formatDigestContent(todayReservations),
        },
        { publicKey: emailjsConfig.publicKey },
      )
      setDigestStatus('sent')
      setTimeout(() => setDigestStatus('idle'), 4000)
    } catch {
      setDigestStatus('error')
      setTimeout(() => setDigestStatus('idle'), 4000)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-cream font-serif text-2xl">Rezervasyonlar</h2>
          <p className="text-cream/40 text-sm mt-1">Sonraki 7 günün rezervasyonları</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Daily Digest Button */}
          <button
            onClick={sendDailyDigest}
            disabled={digestStatus === 'sending'}
            className={`text-[11px] px-4 py-2 border transition-colors tracking-widest uppercase disabled:opacity-50 ${
              digestStatus === 'sent'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                : digestStatus === 'error'
                ? 'border-red-500/40 bg-red-500/10 text-red-400'
                : 'border-cream/20 text-cream/60 hover:text-cream hover:border-cream/40'
            }`}
          >
            {digestStatus === 'sending' && '✉ Gönderiliyor…'}
            {digestStatus === 'sent' && '✓ Özet Gönderildi'}
            {digestStatus === 'error' && '✗ Gönderilemedi'}
            {digestStatus === 'idle' && '✉ Günlük Özet Gönder'}
          </button>

          {/* Stats */}
          <div className="bg-yellow-500/10 border border-yellow-500/20 px-4 py-2 text-center">
            <div className="text-yellow-400 font-bold text-xl">{pending.length}</div>
            <div className="text-yellow-400/60 text-[10px] uppercase tracking-widest">Bekleyen</div>
          </div>
          <div className="bg-terracotta/10 border border-terracotta/20 px-4 py-2 text-center">
            <div className="text-terracotta font-bold text-xl">{todayCount}</div>
            <div className="text-terracotta/60 text-[10px] uppercase tracking-widest">Bugün</div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-terracotta border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_240px] gap-6">
          {/* Table */}
          <div className="bg-charcoal-800 border border-cream/10">
            <div className="px-4 py-3 border-b border-cream/10 flex items-center justify-between">
              <span className="text-cream/60 text-sm">
                {filterDate
                  ? `${filterDate} — ${displayed.length} rezervasyon`
                  : `Sonraki 7 gün: ${upcoming.length} rezervasyon`}
              </span>
              {filterDate && (
                <button
                  onClick={() => setFilterDate('')}
                  className="text-cream/40 hover:text-cream/70 text-xs transition-colors"
                >
                  Filtreyi Temizle
                </button>
              )}
            </div>
            <ReservationTable reservations={displayed} />
          </div>

          {/* Calendar */}
          <ReservationCalendar
            reservations={upcoming}
            selectedDate={filterDate}
            onSelectDate={setFilterDate}
          />
        </div>
      )}
    </div>
  )
}
