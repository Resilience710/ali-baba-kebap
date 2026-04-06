import { useState, useMemo } from 'react'
import { useReservations } from '../../hooks/useReservations'
import { updateReservationStatus, type ReservationDoc } from '../../services/reservationService'

function pad(n: number) {
  return String(n).padStart(2, '0')
}
function todayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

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

export default function ReservationArchivePage() {
  const { reservations, loading } = useReservations()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'rejected' | 'pending'>('all')
  const today = todayStr()

  const archive = useMemo(() => {
    let list = reservations.filter(r => r.date < today)

    if (statusFilter !== 'all') {
      list = list.filter(r => r.status === statusFilter)
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(
        r =>
          r.name.toLowerCase().includes(q) ||
          r.phone.includes(q) ||
          r.date.includes(q)
      )
    }

    // Sort by date descending, then time descending
    return list.sort((a, b) =>
      a.date !== b.date ? b.date.localeCompare(a.date) : b.time.localeCompare(a.time)
    )
  }, [reservations, search, statusFilter, today])

  async function handleDelete(r: ReservationDoc) {
    if (window.confirm(`"${r.name}" (${r.date} ${r.time}) kaydını reddetmek istediğinize emin misiniz?`)) {
      await updateReservationStatus(r.id, 'rejected')
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-cream font-serif text-2xl">Geçmiş Rezervasyonlar</h2>
        <p className="text-cream/40 text-sm mt-1">Bugünden önceki tüm rezervasyonlar</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="İsim, telefon veya tarih ara…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-charcoal border border-cream/15 text-cream placeholder-cream/25 px-4 py-2.5 text-sm focus:outline-none focus:border-terracotta transition-colors"
        />
        <div className="flex gap-2">
          {(['all', 'approved', 'pending', 'rejected'] as const).map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`text-[11px] px-3 py-2 border tracking-widest uppercase transition-colors ${
                statusFilter === s
                  ? 'bg-terracotta border-terracotta text-cream'
                  : 'border-cream/15 text-cream/50 hover:text-cream hover:border-cream/30'
              }`}
            >
              {s === 'all' ? 'Tümü' : STATUS_LABELS[s]}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-charcoal-800 border border-cream/10">
        <div className="px-4 py-3 border-b border-cream/10">
          <span className="text-cream/60 text-sm">
            {loading ? 'Yükleniyor…' : `${archive.length} kayıt bulundu`}
          </span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-terracotta border-t-transparent rounded-full animate-spin" />
          </div>
        ) : archive.length === 0 ? (
          <div className="text-cream/30 text-center py-16 text-sm">
            {search || statusFilter !== 'all' ? 'Arama kriterlerine uyan kayıt bulunamadı.' : 'Henüz geçmiş rezervasyon bulunmuyor.'}
          </div>
        ) : (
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
                {archive.map(r => (
                  <tr key={r.id} className="border-b border-cream/5 hover:bg-cream/3 transition-colors">
                    <td className="py-3 px-4 text-cream whitespace-nowrap">
                      <div className="font-medium">{r.date}</div>
                      <div className="text-cream/40 text-xs">{r.time}</div>
                    </td>
                    <td className="py-3 px-4 text-cream">{r.name}</td>
                    <td className="py-3 px-4 text-cream/70">{r.phone}</td>
                    <td className="py-3 px-4 text-cream">{r.guests}</td>
                    <td className="py-3 px-4 text-cream/50 max-w-[160px] truncate">
                      {r.specialRequests || '—'}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-[11px] border px-2.5 py-1 font-medium ${STATUS_STYLES[r.status]}`}>
                        {STATUS_LABELS[r.status]}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {r.status !== 'rejected' && (
                        <button
                          onClick={() => handleDelete(r)}
                          className="text-[11px] bg-red-800/60 hover:bg-red-700 text-white px-3 py-1 transition-colors"
                        >
                          Reddet
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
