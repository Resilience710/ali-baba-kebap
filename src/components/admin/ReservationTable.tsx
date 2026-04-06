import emailjs from '@emailjs/browser'
import { updateReservationStatus, markEmailSent, type ReservationDoc } from '../../services/reservationService'
import { emailjsConfig } from '../../config/env'
import { buildApprovalWhatsAppMessage, buildWhatsAppUrl } from '../../utils/whatsapp'
import { whatsappConfig } from '../../config/env'

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  approved: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  rejected: 'bg-red-500/20 text-red-400 border-red-500/30',
}
const STATUS_LABELS: Record<string, string> = {
  pending: 'Bekliyor',
  approved: 'Onaylandı',
  rejected: 'Reddedildi',
}

interface Props {
  reservations: ReservationDoc[]
  filterDate?: string
}

export default function ReservationTable({ reservations, filterDate }: Props) {
  const displayed = filterDate
    ? reservations.filter(r => r.date === filterDate)
    : reservations

  async function handleApprove(r: ReservationDoc) {
    await updateReservationStatus(r.id, 'approved')

    // Send confirmation email if EmailJS is configured and not yet sent
    if (emailjsConfig.isConfigured && !r.emailSent) {
      try {
        await emailjs.send(
          emailjsConfig.serviceId,
          emailjsConfig.templateId,
          {
            from_name: r.name,
            phone: r.phone,
            date: r.date,
            time: r.time,
            guests: r.guests,
            special_requests: r.specialRequests || '—',
          },
          { publicKey: emailjsConfig.publicKey },
        )
        await markEmailSent(r.id)
      } catch {
        // Email failed silently — WhatsApp link still works
      }
    }

    // Open WhatsApp approval message
    const waMsg = buildApprovalWhatsAppMessage(
      { name: r.name, date: r.date, time: r.time, guests: r.guests, phone: r.phone },
      'tr',
    )
    window.open(buildWhatsAppUrl(whatsappConfig.number, waMsg), '_blank', 'noopener')
  }

  async function handleReject(r: ReservationDoc) {
    if (window.confirm(`"${r.name}" rezervasyonunu reddetmek istediğinize emin misiniz?`)) {
      await updateReservationStatus(r.id, 'rejected')
    }
  }

  if (displayed.length === 0) {
    return (
      <div className="text-cream/30 text-center py-16 text-sm">
        {filterDate ? `${filterDate} tarihinde rezervasyon yok.` : 'Henüz rezervasyon bulunmuyor.'}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-cream/10 text-cream/40 text-[11px] tracking-widest uppercase">
            <th className="text-left py-3 px-4">Tarih / Saat</th>
            <th className="text-left py-3 px-4">Ad Soyad</th>
            <th className="text-left py-3 px-4">Telefon</th>
            <th className="text-left py-3 px-4">Kişi</th>
            <th className="text-left py-3 px-4">Özel İstek</th>
            <th className="text-left py-3 px-4">Durum</th>
            <th className="text-left py-3 px-4">İşlem</th>
          </tr>
        </thead>
        <tbody>
          {displayed.map(r => (
            <tr key={r.id} className="border-b border-cream/5 hover:bg-cream/3 transition-colors">
              <td className="py-3 px-4 text-cream whitespace-nowrap">
                <div className="font-medium">{r.date}</div>
                <div className="text-cream/40 text-xs">{r.time}</div>
              </td>
              <td className="py-3 px-4 text-cream">{r.name}</td>
              <td className="py-3 px-4 text-cream/70">{r.phone}</td>
              <td className="py-3 px-4 text-cream">{r.guests}</td>
              <td className="py-3 px-4 text-cream/50 max-w-[180px] truncate">{r.specialRequests || '—'}</td>
              <td className="py-3 px-4">
                <span className={`text-[11px] border px-2.5 py-1 font-medium ${STATUS_STYLES[r.status]}`}>
                  {STATUS_LABELS[r.status]}
                </span>
              </td>
              <td className="py-3 px-4">
                {r.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleApprove(r)}
                      className="text-[11px] bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1 transition-colors"
                    >
                      Onayla
                    </button>
                    <button
                      onClick={() => handleReject(r)}
                      className="text-[11px] bg-red-800 hover:bg-red-700 text-white px-3 py-1 transition-colors"
                    >
                      Reddet
                    </button>
                  </div>
                )}
                {r.status === 'approved' && (
                  <button
                    onClick={() => {
                      const waMsg = buildApprovalWhatsAppMessage(
                        { name: r.name, date: r.date, time: r.time, guests: r.guests, phone: r.phone },
                        'tr',
                      )
                      window.open(buildWhatsAppUrl(whatsappConfig.number, waMsg), '_blank', 'noopener')
                    }}
                    className="text-[11px] bg-[#25D366] hover:bg-[#1ebe5d] text-white px-3 py-1 transition-colors"
                  >
                    WA Gönder
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
